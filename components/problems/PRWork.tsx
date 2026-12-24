"use client";

import { useLanguage } from "@/app/i18n";
import { useRef, useState } from "react";
import { Download, Plus, Printer, Trash2 } from "lucide-react";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, silver } from "@/components/home/sections/data";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { printPaper, saveWord } from "@/components/templates/download";
import Paper from "@/components/templates/Paper";
import { box } from "@/components/tools/ui";
import { causeOf } from "@/lib/problems/causes";
import { checkRow, isEmpty, planFor, rank, type CostRow } from "@/lib/problems/plan";
import type { Block } from "@/lib/templates/model";
import { dateError, parseDate, rupees, showDate } from "@/lib/tools/core";
import { useFlow, useToday } from "./Flow";
import { SITE_URL } from "@/lib/site-config";

const sample: CostRow[] = [
  { name: "Regular customers owe money", cost: "8000", control: "yes" },
  { name: "A mechanic leaves every few months", cost: "11000", control: "partly" },
  { name: "The garage is not on Google", cost: "6000", control: "yes" },
];
const controls = { yes: "Yes", partly: "Partly", no: "No" };

const MOST = 4;
const posters = [
  { palette: crimson, height: "lg:min-h-[27rem]" },
  { palette: ember, height: "lg:min-h-[23rem]" },
  { palette: gold, height: "lg:min-h-[19.5rem]" },
  { palette: silver, height: "lg:min-h-[16.5rem]" },
];

/* 4. The cost: the owner fills in the joined tiles of "How the Courses Are Built". The answer stands under them as the home page's Who I Work With posters: the tallest one is the problem to fix first. */
export function PRCost() {
  const { lang, t } = useLanguage();
  const [typed, setRows] = useState(sample);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [changed, setChanged] = useState(false);
  // The sample follows the language of the page; what the visitor typed stays as it is.
  const rows = changed ? typed : typed.map((r) => ({ ...r, name: t(r.name) }));
  const set = (i: number, part: Partial<CostRow>) => {
    setChanged(true);
    setRows(rows.map((x, k) => (k === i ? { ...x, ...part } : x)));
  };
  const order = rank(rows);
  const wrong = rows.some((r) => Object.keys(checkRow(r)).length);
  const columns = ["", "lg:grid-cols-2", "lg:grid-cols-3", "lg:grid-cols-4"][rows.length - 1];

  return (
    <section aria-label={t("What each problem costs you")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="More than one problem?" title="What Does It Cost You?" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("Write what each problem takes from you in a month. A careful guess is fine. The most expensive one that you can act on yourself goes first.")}</p>} />
      <div className="gutter">
        <p className="mb-3 text-sm text-mist">{t(changed ? "Your list stays in this browser." : "A made-up garage in Solapur. Change it to your own.")}</p>
        <div className={`grid gap-px overflow-hidden rounded-2xl bg-veil/15 ring-1 ring-veil/15 ${rows.length > 1 ? "sm:grid-cols-2" : ""} ${columns}`}>
          {rows.map((r, i) => {
            const e = checkRow(r, lang);
            const nameError = touched[`${i}n`] ? e.name : undefined;
            const costError = touched[`${i}c`] ? e.cost : undefined;
            return (
              <fieldset key={i} className={`min-w-0 bg-ink-2 p-5 sm:p-6 ${rows.length === 3 && i === 2 ? "sm:max-lg:col-span-2" : ""}`}>
                <legend className="sr-only">{t("Problem {n}").replace("{n}", String(i + 1))}</legend>
                <div className="flex items-center justify-between"><span aria-hidden className="font-display text-3xl leading-none text-crimson-2">{String(i + 1).padStart(2, "0")}</span>{rows.length > 1 && <button type="button" aria-label={t("Remove problem {n}").replace("{n}", String(i + 1))} onClick={() => { setChanged(true); setTouched({}); setRows(rows.filter((_, k) => k !== i)); }} className="-mr-2 grid size-11 place-items-center text-mist hover:text-crimson-2"><Trash2 className="size-4" aria-hidden /></button>}</div>
                <label htmlFor={`pr-n${i}`} className="mt-2 block text-sm font-semibold text-bone">{t("Problem")}</label>
                <input id={`pr-n${i}`} type="text" maxLength={70} value={r.name} onChange={(x) => set(i, { name: x.target.value })} onBlur={() => setTouched((t) => ({ ...t, [`${i}n`]: true }))} aria-invalid={!!nameError} aria-describedby={nameError ? `pr-ne${i}` : undefined} className={`mt-1.5 ${box(nameError)}`} />
                {nameError && <p id={`pr-ne${i}`} role="alert" className="mt-1 text-sm font-medium text-crimson-2">{nameError}</p>}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={`pr-c${i}`} className="block text-sm font-semibold text-bone">{t("₹ a month")}</label>
                    <input id={`pr-c${i}`} type="text" inputMode="decimal" value={r.cost} onChange={(x) => set(i, { cost: x.target.value })} onBlur={() => setTouched((t) => ({ ...t, [`${i}c`]: true }))} aria-invalid={!!costError} aria-describedby={costError ? `pr-ce${i}` : undefined} className={`mt-1.5 ${box(costError)}`} />
                  </div>
                  <div>
                    <label htmlFor={`pr-k${i}`} className="block text-sm font-semibold text-bone">{t("Can I act?")}</label>
                    <select id={`pr-k${i}`} value={r.control} onChange={(x) => set(i, { control: x.target.value as CostRow["control"] })} className={`mt-1.5 ${box()}`}>{Object.entries(controls).map(([k, v]) => <option key={k} value={k} className="bg-ink text-bone">{t(v)}</option>)}</select>
                  </div>
                </div>
                {costError && <p id={`pr-ce${i}`} role="alert" className="mt-1 text-sm font-medium text-crimson-2">{costError}</p>}
              </fieldset>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {rows.length < MOST && <button type="button" onClick={() => setRows((r) => [...r, { name: "", cost: "", control: "yes" }])} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-5 text-sm font-bold text-bone hover:border-bone"><Plus className="size-4" aria-hidden /> {t("Add a problem")}</button>}
          <button type="button" onClick={() => { setTouched({}); setChanged(!changed); setRows(changed ? sample : [{ name: "", cost: "", control: "yes" }]); }} className="min-h-11 px-3 text-sm font-semibold text-bone hover:text-crimson-2">{t(changed ? "Show the sample again" : "Clear the sample")}</button>
        </div>

        <div aria-live="polite" className="mt-10">
          <h3 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-none tracking-wide text-bone">{t("Fix them in this order")}</h3>
          {order.length > 0 ? (
            <ol className={`mt-5 grid gap-4 sm:grid-cols-2 lg:items-end lg:gap-5 ${order.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {order.map((o, i) => {
                const { palette, height } = posters[i];
                return (
                  <li key={o.name + i} className={`relative flex min-h-[15rem] flex-col overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-7 ${height}`}>
                    <PosterBackdrop palette={palette} />
                    <p className="relative text-base font-semibold" style={{ color: palette.accent }}>{i === 0 ? t("Fix this first") : t("Number {n}").replace("{n}", String(i + 1))}</p>
                    <p className={`relative mt-auto pt-8 font-display leading-none tracking-wide ${i === 0 ? "text-[clamp(3rem,5vw,4.6rem)]" : "text-[clamp(2.4rem,3.4vw,3.2rem)]"}`}>{rupees(o.cost)}</p>
                    <p className="relative mt-1 text-sm text-haze">{t("a month, or {amount} in a year").replace("{amount}", rupees(o.cost * 12))}</p>
                    <p className="relative mt-4 border-t border-white/20 pt-4 text-lg font-semibold leading-snug [overflow-wrap:anywhere]">{o.name}</p>
                    {o.control !== "yes" && <p className="relative mt-1.5 text-base leading-relaxed text-haze">{t(o.control === "partly" ? "Begin with the part that is up to you." : "Not in your hands. Look for a way around it.")}</p>}
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="mt-3 text-base leading-relaxed text-mist">{t(rows.every(isEmpty) ? "Write your first problem and what it costs in a month. The order will appear here." : "Complete one tile, with a name and an amount, and the order will appear here.")}</p>
          )}
          {wrong && order.length > 0 && <p className="mt-3 text-sm text-mist">{t("Tiles that are not complete are left out for now.")}</p>}
        </div>
      </div>
      <div className="gutter mt-10 grid gap-x-12 gap-y-6 text-base leading-relaxed text-mist md:grid-cols-3">
        <p><strong className="font-semibold text-bone">{t("For money that is stuck,")}</strong> {t("do not write the full amount. Write what it costs you to wait: the interest you pay on your own loan, and the discount you miss because you cannot pay a supplier in time.")}</p>
        <p><strong className="font-semibold text-bone">{t("For a person who leaves,")}</strong> {t("count the days when the work was slow, the pay during training and the jobs you had to refuse. Divide it by the months between two people who left.")}</p>
        <p><strong className="font-semibold text-bone">{t("For customers who do not come,")}</strong> {t("take one normal order, and what is left of it after costs. Then guess how many such orders you lose in a month. Be careful and guess low.")}</p>
      </div>
    </section>
  );
}

const marathiDay = new Intl.DateTimeFormat("mr-IN-u-nu-latn", { day: "numeric", month: "long", timeZone: "UTC" });

/* 5. Fourteen days: real dates in large type down the left, what to do beside each. The same plan prints on one page. */
export function PRPlan() {
  const { lang, t } = useLanguage();
  const { plan } = useFlow();
  const today = useToday();
  const [picked, setPicked] = useState("");
  const [message, setMessage] = useState("");
  const paper = useRef<HTMLDivElement>(null);
  const start = picked || today;
  const error = start ? dateError(start, t("the first day"), { min: "2026-01-01" }, lang) : undefined;
  const cause = causeOf(plan?.cause ?? "udhari");
  const days = planFor(cause, t);
  const first = start && !error ? parseDate(start) : NaN;
  const span = (d: { from: number; to: number }) => (d.from === d.to ? t("Day {n}").replace("{n}", String(d.from)) : t("Days {a} to {b}").replace("{a}", String(d.from)).replace("{b}", String(d.to)));
  const dates = (d: { from: number; to: number }) => {
    if (Number.isNaN(first)) return span(d);
    const short = (n: number) => (lang === "mr" ? marathiDay.format((first + n - 1) * 86_400_000) : showDate(first + n - 1).replace(/ \d{4}$/, ""));
    const [a, b] = [short(d.from), short(d.to)];
    if (d.from === d.to) return a;
    return t("{a} to {b}").replace("{a}", a.split(" ")[1] === b.split(" ")[1] ? a.split(" ")[0] : a).replace("{b}", b);
  };
  const blocks: Block[] = [
    { t: "title", text: t("My 14-day plan"), sub: t(plan ? plan.name : "Sample") },
    { t: "pairs", rows: [[t("Likely cause"), t(cause.title)], [t("The number I watch"), t(cause.number)], [t("Number on day 1"), "______________"], [t("Number on day 13"), "______________"]] },
    { t: "table", head: [t("Date"), t("What I do"), t("Done")], rows: days.map((d) => [dates(d), `**${d.title}**\n${d.text}`, ""]), widths: [2, 7, 1] },
    { t: "head", text: t("One line every evening") },
    { t: "table", head: [t("Day"), t("What happened today")], rows: Array.from({ length: 9 }, (_, i) => [String(i + 4), ""]), widths: [1, 9] },
    { t: "p", text: t("Made on {site}").replace("{site}", `${SITE_URL.replace("https://", "")}/problems`), small: true },
  ];
  const word = async () => {
    try {
      await saveWord(blocks, t("My 14-day plan"), "14-day-plan");
      setMessage("Your file is in the downloads folder.");
    } catch {
      setMessage("The file could not be made. Please use the print button.");
    }
  };

  return (
    <section id="plan" aria-label={t("Your 14 days")} className="scroll-mt-16 pt-20 lg:pt-28">
      <SectionHeading kicker="Reading does not fix it" title="Your 14 Days" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{plan ? t("You said: “{name}” This plan is for the cause that your answers pointed to.").replace("{name}", t(plan.name)) : t("This sample is for money that customers owe. Answer the questions above, and it changes to your own problem.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h3 className="font-display text-[clamp(2rem,3.2vw,3rem)] leading-[0.95] tracking-wide text-crimson-2">{t(cause.title)}</h3>
          <label htmlFor="pr-start" className="mt-7 block text-base font-semibold text-bone">{t("First day")}</label>
          <input id="pr-start" type="date" value={start} onChange={(e) => { setPicked(e.target.value); setMessage(""); }} aria-invalid={!!error} aria-describedby={error ? "pr-start-e" : undefined} className={`mt-2 max-w-60 ${box(error)}`} />
          {error && <p id="pr-start-e" role="alert" className="mt-1.5 text-sm font-medium text-crimson-2">{error}</p>}
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={word} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-5 text-sm font-bold text-white transition hover:bg-blaze-deep"><Download className="size-4" aria-hidden /> Word</button>
            <button type="button" onClick={() => printPaper(paper.current!.querySelector<HTMLElement>(".paper")!, "14-day-plan")} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-5 text-sm font-bold text-bone transition hover:border-bone"><Printer className="size-4" aria-hidden /> {t("Print or save as PDF")}</button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-sm text-bone">{t(message)}</p>
          <p className="mt-3 text-base leading-relaxed text-mist">{t("Tell one person about the plan, and ask them to call you on day 7. It can be your husband, your wife or your accountant.")}</p>
        </div>
        <ol>
          {days.map((d) => (
            <li key={d.from} className="grid gap-2 border-t border-veil/15 py-6 last:border-b md:grid-cols-[15rem_minmax(0,1fr)] md:gap-8">
              <p className="font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none tracking-wide text-bone">{dates(d)}<span className="mt-1.5 block font-sans text-sm tracking-normal text-mist">{span(d)}</span></p>
              <div><h4 className="text-lg font-semibold leading-snug text-bone">{d.title}</h4><p className="mt-1.5 max-w-2xl text-base leading-relaxed text-mist">{d.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
      <div ref={paper} hidden><Paper blocks={blocks} lang={lang} /></div>
    </section>
  );
}
