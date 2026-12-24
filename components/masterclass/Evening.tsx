"use client";

import { useLanguage } from "@/app/i18n";
import { useState } from "react";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { parts } from "./data";

const all = parts.flatMap((p) => p.fields);

/* 2. The evening: five parts run down the left, each with its minutes, one short video of his and a line to write. The answers collect on a pale sheet that stays on the right. Nothing is sent. */
export default function Evening() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [a, setA] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const filled = all.filter((f) => a[f.id]?.trim()).length;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${t("My one-page plan")}\n\n${all.map((f) => `${t(f.label)}:\n${a[f.id]?.trim() || "..."}`).join("\n\n")}`);
      setState("done");
    } catch {
      setState("failed");
    }
  };

  return (
    <section aria-label={t("The 90 minutes, part by part")} className="pt-24 lg:pt-32">
      <SectionHeading kicker="You can begin tonight" title="Try the 90 Minutes Now" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("These are the five parts of the plan. Each has a short video by Sagar, about two minutes long, and something to write about your own business. Your page fills up as you type.")}</p>} />
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <ol>
          {parts.map((p) => (
            <motion.li key={p.k} {...rise(0, 24)} className="border-t border-veil/20 py-9 first:border-t-0 first:pt-0">
              <p className="font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none tracking-wide text-crimson-2">{t("{from} to {to} min").replace("{from}", String(p.from)).replace("{to}", String(p.to))}</p>
              <h3 className="mt-1.5 font-display text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.9] tracking-wide text-bone">{t(p.k)}</h3>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Screen slot={`mc-${p.video.id}`} video={p.video} small sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw" />
                <div className="text-base leading-relaxed text-mist">
                  <p>{t(p.v)}</p>
                  <p className="mt-2.5 text-bone">{t(p.example)}</p>
                </div>
              </div>
              <p className="mt-5 text-base leading-relaxed text-mist">{t(p.more)}</p>
              <div className="mt-5 grid gap-4">
                {p.fields.map((f) => (
                  <div key={f.id}>
                    <label htmlFor={`mc-${f.id}`} className="block text-lg font-semibold leading-snug text-bone">{t(f.label)}</label>
                    <input id={`mc-${f.id}`} type="text" maxLength={90} autoComplete="off" value={a[f.id] ?? ""} placeholder={t(f.hint)} onChange={(e) => { setA({ ...a, [f.id]: e.target.value }); setState("idle"); }} className="mt-2 min-h-14 w-full rounded-xl bg-ink-2 px-4 text-lg text-bone outline-none ring-1 ring-veil/25 placeholder:text-smoke focus:ring-2 focus:ring-crimson-2" />
                  </div>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>

        <div>
          <motion.aside {...rise(0.1, 30)} aria-label={t("Your page")} className="rounded-2xl bg-paper p-6 text-[#0b0a0d] sm:p-7 lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-y-auto">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-[clamp(2.2rem,3vw,2.8rem)] leading-none tracking-wide">{t("My One-Page Plan")}</h3>
              <p aria-live="polite" className="whitespace-nowrap text-base font-semibold text-crimson">{t("{n} of {total}").replace("{n}", String(filled)).replace("{total}", String(all.length))}</p>
            </div>
            <dl className="mt-4">
              {all.map((f) => (
                <div key={f.id} className="border-t border-[#0b0a0d]/20 py-1.5">
                  <dt className="text-sm text-[#0b0a0d]/75">{t(f.label)}</dt>
                  <dd className={`min-h-[1.5rem] break-words font-serif text-[1.25rem] italic leading-tight ${a[f.id]?.trim() ? "" : "text-[#0b0a0d]/60"}`}>{a[f.id]?.trim() || t("not written yet")}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-1.5 border-t border-[#0b0a0d]/20 pt-3">
              <button type="button" onClick={copy} disabled={!filled} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep disabled:cursor-not-allowed disabled:opacity-40">
                {state === "done" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />} {t(state === "done" ? "Copied" : "Copy my page")}
              </button>
              <p aria-live="polite" className="mt-2 text-sm leading-snug text-[#0b0a0d]/75">{t(state === "failed" ? "Your browser did not allow it. Take a screenshot of the page." : state === "done" ? "Now send it to yourself on WhatsApp." : "It stays in your browser. We do not see it.")}</p>
            </div>
          </motion.aside>
        </div>
      </div>
      <motion.p {...rise()} className="gutter mt-4 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Do you want to go deeper on one part?")}</span> {t("Work out your")} <Link href="/business-ideas#break-even" className="text-bone underline decoration-crimson-2 underline-offset-4">{t("break-even")}</Link>, {t("check your")} <Link href="/tools/shop-profit-calculator" className="text-bone underline decoration-crimson-2 underline-offset-4">{t("shop’s real profit")}</Link>, {t("or read about")} <Link href="/topics/sales#follow-up" className="text-bone underline decoration-crimson-2 underline-offset-4">{t("following up")}</Link>. {t("All of these are free.")}</span></motion.p>
    </section>
  );
}
