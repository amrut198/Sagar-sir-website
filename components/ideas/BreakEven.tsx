"use client";

import { useLanguage } from "@/app/i18n";
import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const inr = (n: number) => n.toLocaleString("en-IN");
const fields = [
  { id: "fixed", label: "Fixed costs in a month", hint: "Rent, electricity, helper, phone, transport", max: 9999999 },
  { id: "price", label: "Price of one packet, plate or job", hint: "What the customer pays you", max: 999999 },
  { id: "cost", label: "Your cost for that one", hint: "Material, packing and delivery", max: 999999 },
] as const;

/* 6. Check 4: a working break-even sum. It opens with the masala unit's figures; the visitor types their own, and nothing is saved. */
export default function BreakEven() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [v, setV] = useState({ fixed: "18000", price: "100", cost: "60" });
  const [fixed, price, cost] = [Number(v.fixed), Number(v.price), Number(v.cost)];
  const left = price - cost;
  const ok = fixed > 0 && price > 0 && left > 0;
  const need = ok ? Math.ceil(fixed / left) : 0;
  const day = Math.ceil(need / 30);
  const higher = Math.ceil((fixed * 10) / (price * 11 - cost * 10));

  return (
    <section aria-label={t("Check 4: find your break-even point")} className="pt-24 lg:pt-36">
      <SectionHeading kicker="Check 4 of 6" title="How Many Must You Sell a Day?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Break-even is the number of sales at which you stop losing money each month. The figures below are for the masala unit in Sangli. Type your own over them.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl ring-1 ring-veil/10 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_minmax(0,3fr)]">
          <form className="flex flex-col justify-center gap-6 bg-ink-2 p-6 sm:p-9" onSubmit={(e) => e.preventDefault()}>
            {fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={`be-${f.id}`} className="block text-lg font-semibold leading-snug text-bone">{t(f.label)}</label>
                <p id={`be-${f.id}-hint`} className="text-base text-mist">{t(f.hint)}</p>
                <div className="mt-2 flex items-center rounded-xl bg-ink ring-1 ring-veil/25 focus-within:ring-2 focus-within:ring-crimson-2">
                  <span aria-hidden className="pl-4 text-xl text-mist">₹</span>
                  <input id={`be-${f.id}`} aria-describedby={`be-${f.id}-hint`} type="text" inputMode="numeric" autoComplete="off" value={v[f.id]} onChange={(e) => setV({ ...v, [f.id]: String(Math.min(f.max, Number(e.target.value.replace(/\D/g, "")))).replace(/^0$/, "") })} className="min-h-14 w-full min-w-0 bg-transparent px-2 text-2xl font-semibold text-bone outline-none" />
                </div>
              </div>
            ))}
          </form>
          <div aria-live="polite" className="flex flex-col justify-center bg-crimson p-6 text-white sm:p-9">
            {ok ? (
              <>
                <p className="text-lg font-semibold">{t("You must sell")}</p>
                <p className="mt-1 break-words font-display text-[clamp(3.6rem,6vw,4.6rem)] leading-none tracking-wide">{t("{n} a day").replace("{n}", inr(day))}</p>
                <p className="mt-2 text-lg font-semibold leading-snug">{t("or {n} in a month, only to cover your costs.").replace("{n}", inr(need))}</p>
                <p className="mt-5 border-t border-white/35 pt-5 text-base leading-relaxed">{t("Each sale leaves ₹{left}, and ₹{fixed} ÷ ₹{left} gives {need}. Your own salary is not in it yet. Add it to the fixed costs and look again.").replaceAll("{left}", inr(left)).replace("{fixed}", inr(fixed)).replace("{need}", inr(need))}</p>
                <p className="mt-3 text-base leading-relaxed"><span className="font-semibold">{t("If you charge 10% more,")}</span> {t("{n} in a month will do.").replace("{n}", inr(higher))}</p>
              </>
            ) : (
              <>
                <p className="font-display text-[clamp(2.6rem,4vw,3.6rem)] leading-[0.92] tracking-wide">{t(price > 0 && cost >= price ? "Every sale loses money" : "Fill in all three")}</p>
                <p className="mt-3 text-base leading-relaxed">{t(price > 0 && cost >= price ? "Your cost is as high as your price. Selling more will only increase the loss. Change the price, the size or the material first." : "Rough figures are enough for a first look. You can correct them when you have the quotes.")}</p>
              </>
            )}
          </div>
          <div className="relative min-h-[18rem] sm:min-h-[24rem]">
            <Image src="/images/course-linkedin.webp" alt="Sagar Babar in a light blue blazer in his office" fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} className="object-cover object-[46%_18%]" />
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Now say the number aloud.")}</span> {t("Fifteen masala packets a day, every day, in your area. If that sounds like too many, change the price, the cost or the idea before you buy the grinder. This sum works in your browser and nothing is saved.")}</p>
      </motion.div>
    </section>
  );
}
