"use client";

import { useLanguage } from "@/app/i18n";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Check, Download, Printer } from "lucide-react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { printPaper, saveWord } from "@/components/templates/download";
import Paper from "@/components/templates/Paper";
import { ChoiceField, DateField, NumberField, SelectField } from "@/components/tools/ui";
import { checkLicence, checklist, trades, type LicenceValues, type TradeId } from "@/lib/licences/checklist";
import { CHECKED, paperOf, stages } from "@/lib/licences/papers";
import type { Block } from "@/lib/templates/model";
import { structureRows, structures } from "./data";
import { useValues } from "./Values";
import { SITE_URL } from "@/lib/site-config";

const quick: [TradeId, string][] = [["tiffin", "Tiffin or baking"], ["shop", "A shop"], ["restaurant", "Hotel or café"], ["salon", "Salon or gym"], ["agency", "Office or agency"], ["masala", "Masala or snacks"], ["coaching", "Coaching class"], ["factory", "A workshop"]];

/* 1. Hero: the courses page opening, turned around. His poster stands on the left; the title and eight kinds of business are on the right, and choosing one fills in the checklist. */
export function LIHero() {
  const { lang, t } = useLanguage();
  const { set, values, changed } = useValues();
  const reduced = useReducedMotionPref();
  const up = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="li-title" className="relative overflow-hidden pt-28 lg:pt-32">
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
        <motion.div {...up(0.15)} className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl ring-1 ring-white/10 max-lg:order-last max-lg:aspect-[4/3] lg:max-h-[38rem]">
          <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk with a laptop" fill priority sizes="(max-width: 1024px) 92vw, 40vw" quality={90} className="object-cover object-[50%_20%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 via-45% to-transparent" />
          <p className="absolute inset-x-0 bottom-0 p-6 font-serif text-[1.6rem] italic leading-[1.2] text-paper sm:p-8 sm:text-[1.9rem]">{t("Do not pay an agent for a paper that you do not need.")}</p>
        </motion.div>
        <div>
          <motion.h1 id="li-title" {...up(0)} className="flex items-center gap-3 text-sm font-semibold text-crimson-2"><span aria-hidden className="h-px w-8 bg-crimson-2" /> {t("Business licence in Maharashtra")}</motion.h1>
          <motion.p {...up(0.08)} className="mt-4 font-display uppercase leading-[0.86] tracking-wide text-bone" style={{ fontSize: lang === "mr" ? "clamp(2.7rem, 5.6vw, 5.4rem)" : "clamp(3.2rem, 7vw, 6.8rem)" }}>{t("Which papers")} <span className="block font-serif text-[0.9em] normal-case italic leading-[1] tracking-normal text-crimson-2">{t("do you really need?")}</span></motion.p>
          <motion.p {...up(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-mist">{t("It depends on what you sell, where you sit and how big you are. Tell us what you are opening. You will get your own list in the right order, with the fee, the last date and the official website.")}</motion.p>
          <motion.div {...up(0.24)} className="mt-7">
            <h2 className="text-lg font-semibold text-bone">{t("What are you opening?")}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {quick.map(([id, label]) => {
                const on = changed && values.trade === id;
                return <li key={id}><a href="#checklist" onClick={() => set({ trade: id })} aria-current={on ? "true" : undefined} className={`flex min-h-14 items-center justify-center rounded-xl px-3 text-center text-base font-semibold leading-tight ring-1 transition-colors ${on ? "bg-crimson text-white ring-crimson" : "bg-ink-2 text-bone ring-veil/15 hover:bg-crimson hover:text-white hover:ring-crimson"}`}>{t(label)}</a></li>;
              })}
            </ul>
            <a href="#all" className="mt-5 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("Or read about all 20 licences")} <ArrowDown className="size-4" aria-hidden /></a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const areas = [{ value: "city", label: "City or town" }, { value: "village", label: "Village" }] as const;
const places = [{ value: "home", label: "From home" }, { value: "shop", label: "Shop, office or gala" }] as const;
const owners = [{ value: "one", label: "Only me" }, { value: "partners", label: "Partners" }, { value: "company", label: "LLP or company" }] as const;
const sells = [{ value: "near", label: "Only in Maharashtra, not on a marketplace" }, { value: "marketplace", label: "On Amazon, Meesho or another marketplace" }, { value: "states", label: "Also in other states" }, { value: "abroad", label: "Also outside India" }] as const;
const yesNo = [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }] as const;

/* 2. The checklist: the joined tiles of "How the Courses Are Built" hold the questions. The answer runs under them in four stages, a large title on the left and that stage's papers as tiles on the right. */
export function LIChecklist() {
  const { lang, t } = useLanguage();
  const { values: v, set, changed } = useValues();
  const [touched, setTouched] = useState<Partial<Record<keyof LicenceValues, boolean>>>({});
  const [message, setMessage] = useState("");
  const paper = useRef<HTMLDivElement>(null);
  const errors = checkLicence(v, lang);
  const tr = <V extends string>(list: readonly { value: V; label: string }[]) => list.map((o) => ({ value: o.value, label: t(o.label) }));
  const ready = !Object.keys(errors).length;
  const items = ready ? checklist(v, t, lang) : [];
  const need = items.filter((i) => i.status === "need").length;
  const change = (part: Partial<LicenceValues>) => { setMessage(""); set(part); };
  const field = (key: "workers" | "sales" | "opens") => ({ value: v[key], error: touched[key] ? errors[key] : undefined, onChange: (x: string) => change({ [key]: x }), onBlur: () => setTouched((x) => ({ ...x, [key]: true })) });
  const tile = "min-w-0 bg-ink-2 p-5 sm:p-7";

  const blocks: Block[] = [
    { t: "title", text: t("My licence checklist"), sub: t(trades[v.trade].label) },
    ...stages.flatMap((s): Block[] => {
      const list = items.filter((i) => paperOf(i.id).stage === s.id);
      return list.length ? [{ t: "head", text: t(s.title) }, { t: "table", head: ["Paper", "Why", "Fee and last date", "Done"].map(t), rows: list.map((i) => { const p = paperOf(i.id); return [`**${t(p.name)}**\n${t(i.status === "need" ? "Get this" : "Ask if you need it")}`, i.why, [t(p.fee), i.by, p.portal?.label].filter(Boolean).join("\n"), ""]; }), widths: [3, 4.4, 3.6, 0.9] }] : [];
    }),
    { t: "p", text: t("Rules checked on {date}. Confirm each one on the official website before you pay. Made on {site}/licences").replace("{date}", t(CHECKED)).replace("{site}", SITE_URL.replace("https://", "")), small: true },
  ];
  const file = lang === "mr" ? "licence-checklist-marathi" : "licence-checklist";
  const word = async () => {
    try {
      await saveWord(blocks, t("My licence checklist"), file);
      setMessage("Your file is in the downloads folder.");
    } catch {
      setMessage("The file could not be made. Please use the print button.");
    }
  };

  return (
    <section id="checklist" aria-label={t("Your licence checklist")} className="scroll-mt-14 pt-20 lg:pt-28">
      <SectionHeading kicker="Your own list" title="Your Papers, in Order" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t(changed ? "The list changes with every answer. Nothing is saved or sent to us." : "This is a sample: a tiffin service with a rented kitchen. Change the answers to yours.")}</p>} />
      <div className="gutter">
        <form noValidate onSubmit={(e) => e.preventDefault()} className="grid gap-px overflow-hidden rounded-2xl bg-veil/15 ring-1 ring-veil/15 md:grid-cols-2 lg:grid-cols-3">
          <div className={`${tile} space-y-5`}>
            <SelectField label={t("Your business")} value={v.trade} onChange={(x) => change({ trade: x })} options={(Object.keys(trades) as TradeId[]).map((id) => ({ value: id, label: t(trades[id].label) }))} />
            <ChoiceField label={t("Where is it?")} value={v.area} onChange={(x) => change({ area: x })} options={tr(areas)} />
            <ChoiceField label={t("You work from")} value={v.place} onChange={(x) => change({ place: x })} options={tr(places)} />
          </div>
          <div className={`${tile} space-y-5`}>
            <ChoiceField label={t("Who owns it?")} value={v.owners} onChange={(x) => change({ owners: x })} options={tr(owners)} />
            <SelectField label={t("Where will you sell?")} value={v.sells} onChange={(x) => change({ sells: x })} options={tr(sells)} />
            <ChoiceField label={t("Will you sell sealed packs with your own name?")} value={v.packs} onChange={(x) => change({ packs: x })} options={tr(yesNo)} />
          </div>
          <div className={`${tile} space-y-5 md:max-lg:col-span-2`}>
            <NumberField {...field("workers")} label={t("Workers, without you")} />
            <NumberField {...field("sales")} label={t("Sales you expect in a year")} prefix="₹" />
            <DateField {...field("opens")} label={t("Opening day, if you know it")} />
          </div>
        </form>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
          <p role="status" className="text-lg font-semibold text-bone">{ready ? t("{a} papers to get, and {b} to ask about").replace("{a}", String(need)).replace("{b}", String(items.length - need)) : t("Correct the field marked in red to see your list.")}</p>
          {ready && <div className="flex flex-wrap items-center gap-2"><button type="button" onClick={word} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-5 text-sm font-bold text-white transition hover:bg-blaze-deep"><Download className="size-4" aria-hidden /> Word</button><button type="button" onClick={() => printPaper(paper.current!.querySelector<HTMLElement>(".paper")!, file)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-5 text-sm font-bold text-bone transition hover:border-bone"><Printer className="size-4" aria-hidden /> {t("Print or save as PDF")}</button></div>}
        </div>
        <p role="status" className="min-h-5 text-sm text-mist">{t(message)}</p>

        <ol>
          {ready && stages.map((s, n) => {
            const list = items.filter((i) => paperOf(i.id).stage === s.id);
            if (!list.length) return null;
            return (
              <li key={s.id} className="grid gap-6 border-t border-veil/15 py-9 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-10">
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <span aria-hidden className="font-display text-3xl leading-none text-crimson-2">{String(n + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-display text-[clamp(2.1rem,3.2vw,3rem)] leading-[0.95] tracking-wide text-bone">{t(s.title)}</h3>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-mist">{t(s.line)}</p>
                </div>
                <ul className="grid gap-px self-start overflow-hidden rounded-2xl bg-veil/15 ring-1 ring-veil/15 md:grid-cols-2">
                  {list.map((i, k) => {
                    const p = paperOf(i.id);
                    const get = i.status === "need";
                    return (
                      <li key={i.id} className={`flex flex-col bg-ink-2 p-5 sm:p-6 ${k === list.length - 1 && list.length % 2 ? "md:col-span-2" : ""}`}>
                        <p className={`text-sm font-semibold ${get ? "text-crimson-2" : "text-mist"}`}>{get ? <span className="inline-flex items-center gap-1.5"><Check className="size-4" strokeWidth={3} aria-hidden /> {t("Get this")}</span> : t("Ask if you need it")}</p>
                        <h4 className="mt-1.5 text-lg font-semibold leading-snug text-bone">{t(p.name)}</h4>
                        <p className="mt-1.5 text-base leading-relaxed text-mist">{i.why}</p>
                        <p className="mt-3 text-base leading-relaxed text-bone">{t(p.fee)}{i.by && <span className="block font-semibold text-crimson-2">{i.by}</span>}</p>
                        {(p.portal || p.help) && <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4 text-base">{p.portal && <a href={p.portal.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-bone underline decoration-crimson-2 underline-offset-4 [overflow-wrap:anywhere] hover:text-crimson-2">{p.portal.label}<ArrowUpRight className="size-4 shrink-0" aria-hidden /></a>}{p.help && <Link href={p.help.href} className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t(p.help.label)}</Link>}</p>}
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
      <div ref={paper} hidden>{ready && <Paper blocks={blocks} lang={lang} />}</div>
    </section>
  );
}

/* 3. The structure: the comparison table of the courses page, four kinds of ownership with the first one lit. On phones each one is a short block. */
export function LIStructure() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Choose how you own the business")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Decide this before any form" title="Who Owns the Business?" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("Every other paper is made in this name. If you change it later, you do most of the work again.")}</p>} />
      <div className="gutter">
        <table className="hidden w-full border-separate border-spacing-0 text-left lg:table">
          <caption className="sr-only">{t("Four kinds of ownership compared")}</caption>
          <thead><tr><td className="w-[17%]" />{structures.map((s, i) => <th key={s.name} scope="col" className={`px-5 pb-4 pt-5 align-bottom ${i === 0 ? "rounded-t-2xl bg-crimson-2/[0.07] ring-1 ring-inset ring-crimson-2/30" : ""}`}>{s.note && <span className="mb-1.5 block text-sm font-semibold text-crimson-2">{t(s.note)}</span>}<span className="block font-display text-[2rem] font-normal leading-[0.95] tracking-wide text-bone">{t(s.name)}</span></th>)}</tr></thead>
          <tbody>{structureRows.map((r, k) => <tr key={r}><th scope="row" className="border-t border-veil/15 py-4 pr-4 align-top text-base font-semibold text-bone">{t(r)}</th>{structures.map((s, i) => <td key={s.name} className={`border-t border-veil/15 px-5 py-4 align-top text-base leading-relaxed text-mist ${i === 0 ? "bg-crimson-2/[0.07]" : ""} ${i === 0 && k === structureRows.length - 1 ? "rounded-b-2xl" : ""}`}>{t(s.cells[k])}</td>)}</tr>)}</tbody>
        </table>
        <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">{structures.map((s, i) => <li key={s.name} className={`rounded-2xl p-5 ring-1 ${i === 0 ? "bg-crimson-2/[0.07] ring-crimson-2/30" : "bg-ink-2 ring-veil/10"}`}>{s.note && <p className="text-sm font-semibold text-crimson-2">{t(s.note)}</p>}<h3 className="font-display text-[2rem] leading-none tracking-wide text-bone">{t(s.name)}</h3><dl className="mt-3">{structureRows.map((r, k) => <div key={r} className="border-t border-veil/15 py-2.5"><dt className="text-sm font-semibold text-bone">{t(r)}</dt><dd className="text-base leading-relaxed text-mist">{t(s.cells[k])}</dd></div>)}</dl></li>)}</ul>
        <p className="mt-6 max-w-4xl text-base leading-relaxed text-mist"><strong className="font-semibold text-bone">{t("Not sure?")}</strong> {t("Many owners begin alone as a proprietor and change when a partner or an investor comes. If two of you begin together, write the")} <Link href="/templates/partnership-deed" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("partnership deed")}</Link> {t("first. For an LLP or a company, talk to a CA about the yearly cost, because that part does not stop in a bad year.")}</p>
      </div>
    </section>
  );
}
