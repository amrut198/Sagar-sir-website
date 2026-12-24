"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, X } from "lucide-react";
import { crimson, ember, gold, reviews, rose, silver, type Palette } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { useLanguage } from "@/app/i18n";
import { advance, cake, day, judge, months, stages, woFaqs } from "./data";

/* 4. The advance rule: one cake cut in two, grey without an advance and in colour with it. The message to send sits across both. */
export function WOAdvance() {
  const { reduced, rise } = useRise();
  const { lang: siteLang, t } = useLanguage();
  const [picked, setPicked] = useState<"en" | "mr" | null>(null);
  const [copied, setCopied] = useState(false);
  const lang = picked ?? (siteLang === "mr" ? "mr" : "en");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(advance[lang]);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };
  const half = "relative isolate flex min-h-[21rem] flex-col justify-end overflow-hidden px-[var(--gutter)] pb-8 pt-24 lg:min-h-[min(38rem,78vh)] lg:pb-36";
  return (
    <section aria-label={t("No advance, no order")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="The rule that protects you" title="No Advance, No Order" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("The same {price} cake, sold two ways.").replace("{price}", `₹${cake.price}`)}</p>} />
      <div className="grid bg-[#07070a] text-paper lg:grid-cols-[58fr_42fr]">
        <div className={half}>
          <motion.div
            aria-hidden
            className="absolute inset-y-0 left-0 -z-10 w-full lg:w-[172.42%]"
            initial={{ filter: reduced ? "grayscale(1) brightness(0.75)" : "grayscale(0) brightness(1)" }}
            whileInView={{ filter: "grayscale(1) brightness(0.75)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.4, delay: reduced ? 0 : 0.4, ease: EASE }}
          >
            <Image src="/images/women/slice.webp" alt="A slice of layered chocolate cake with a cherry" fill sizes="(max-width: 1024px) 108vw, 100vw" quality={90} className="object-cover object-[60%_30%] lg:object-[50%_35%]" />
          </motion.div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-10% via-[#07070a]/70 via-45% to-transparent" />
          <p className="font-serif text-2xl italic text-paper/90">{t("Without an advance")}</p>
          <h3 className="mt-1 font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide">{t("Order cancelled")}</h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-paper/90">
            {t("After the cake is ready. {material} of materials and {hours} hours of your work are gone.").replace("{material}", `₹${cake.material}`).replace("{hours}", String(cake.hours))}
          </p>
        </div>
        <div className={`${half} lg:border-l-4 lg:border-paper`}>
          <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[238.1%]" style={{ filter: "saturate(1.45) brightness(1.15)" }}>
            <Image src="/images/women/slice.webp" alt="A slice of layered chocolate cake with a cherry" fill sizes="(max-width: 1024px) 108vw, 100vw" quality={90} className="object-cover object-[60%_30%] lg:object-[50%_35%]" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-10% via-[#07070a]/70 via-45% to-transparent" />
          <p className="font-serif text-2xl italic text-[#d9b46a]">{t("With a 50% advance")}</p>
          <h3 className="mt-1 font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide">{t("{amount} in hand").replace("{amount}", `₹${cake.price / 2}`)}</h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-paper/90">{t("Before you switch on the oven. The rest comes at delivery.")}</p>
        </div>
      </div>
      <motion.div {...rise(0, 50)} className="gutter relative -mt-1 lg:-mt-24">
        <div className="rounded-2xl bg-crimson p-6 text-white sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-lg font-semibold leading-snug">{t("Send everyone this same message. Then it is a rule, not a favour.")}</p>
            <div role="group" aria-label={t("Message language")} className="inline-flex rounded-full bg-black/25 p-1">
              {(["en", "mr"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={lang === l}
                  onClick={() => {
                    setPicked(l);
                    setCopied(false);
                  }}
                  className={`min-h-11 rounded-full px-5 text-sm font-bold transition-colors ${lang === l ? "bg-paper text-[#0b0a0d]" : "text-white hover:bg-black/20"}`}
                >
                  {t(l === "en" ? "English" : "Marathi")}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid gap-6 border-t border-white/30 pt-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
            <p lang={lang} className={`font-bold ${lang === "en" ? "text-[clamp(1.7rem,3.2vw,3rem)] leading-[1.15]" : "text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.4]"}`}>
              {advance[lang]}
            </p>
            <button type="button" onClick={copy} className="inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-paper px-7 text-sm font-bold text-[#0b0a0d] transition hover:bg-white">
              {copied ? <Check className="size-5" strokeWidth={3} aria-hidden /> : <Copy className="size-5" aria-hidden />}
              <span aria-live="polite">{t(copied ? "Copied. Paste it in WhatsApp" : "Copy your message")}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 5. One day from morning to dinner. The panels get wider as the day becomes yours. */
export function WODay() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const panel = "relative isolate flex h-[17rem] flex-col justify-end overflow-hidden rounded-2xl p-5 text-paper sm:h-[20rem] lg:h-[min(36rem,70vh)] lg:min-h-[27rem] lg:p-6";
  return (
    <section aria-label={t("Fitting the business around family time")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Two full jobs, one day" title="Your Day, With a Closing Time" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Most women who work from home manage two full jobs. If customers can reach you at any minute, neither job ever ends. A few fixed timings give you your evening back.")}</p>} />
      <ol className="gutter grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.15fr_2fr]">
        {day.map((d, k) => (
          <motion.li key={d.when} {...rise(k * 0.07, 40)} className={panel}>
            <Image src={d.img} alt={photoAlt(d.img)} fill sizes="(max-width: 640px) 96vw, 50vw" style={{ objectPosition: d.pos }} className="-z-10 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/60 to-transparent" />
            <p className="font-serif text-2xl italic text-[#d9b46a]">{t(d.when)}</p>
            <h3 className="mt-1 font-display text-[2.3rem] leading-[0.9] tracking-wide lg:text-[clamp(2rem,2.7vw,2.8rem)]">{t(d.title)}</h3>
            <p className="mt-2 text-base leading-snug text-paper/90">{t(d.text)}</p>
          </motion.li>
        ))}
        <motion.li {...rise(0.21, 40)} className={`${panel} bg-crimson`}>
          <p className="font-display text-[4.6rem] leading-[0.9]">
            7<span className="ml-1 text-[0.36em]">{t("PM")}</span>
          </p>
          <h3 className="mt-3 font-display text-[2.3rem] leading-[0.9] tracking-wide lg:text-[clamp(2rem,2.7vw,2.8rem)]">{t("Orders close")}</h3>
          <p className="mt-2 text-base leading-snug">{t("For tomorrow. Customers adjust quickly.")}</p>
        </motion.li>
        <motion.li {...rise(0.28, 40)} className={`${panel} sm:col-span-2 lg:col-span-1`}>
          <Image src="/images/women/dinner.webp" alt="Rice, dal and vegetables served in brass bowls" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="-z-10 object-cover object-[45%_50%]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-transparent" />
          <h3 className="font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide">{t("Dinner is yours")}</h3>
          <p className="mt-2 text-base leading-snug text-paper/90">{t("The phone can wait. The rule is already on your profile.")}</p>
        </motion.li>
      </ol>
      <p className="gutter mt-5 text-base leading-relaxed text-mist">
        <strong className="text-bone">{t("Plus one money hour a week,")}</strong> {t("to update your cash sheet and plan the next one.")}
      </p>
    </section>
  );
}

/* 6. Kitchen to outlet: four photos that grow, standing on one floor. */
export function WOStages() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("From home kitchen to your own outlet")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Four stages" title="From Kitchen to Outlet" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Nobody has to reach stage four. Staying home-based and profitable is also a good business.")}</p>} />
      <ol className="gutter grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1.2fr_1.35fr] lg:items-end lg:gap-4">
        {stages.map((s, k) => (
          <motion.li key={s.title} {...rise(k * 0.1, 60)} className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl p-5 text-paper lg:h-(--h) lg:min-h-0 lg:p-6" style={{ "--h": s.h } as CSSProperties}>
            <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 640px) 100vw, 45vw" quality={90} style={{ objectPosition: s.pos }} className="-z-10 object-cover transition-transform duration-1000 ease-out group-hover:scale-105" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black from-15% via-black/70 via-50% to-transparent" />
            <span aria-hidden className="absolute left-5 top-4 font-display text-5xl leading-none text-paper [text-shadow:0_2px_16px_rgba(0,0,0,0.7)]">{k + 1}</span>
            <h3 className="font-display text-[clamp(2.4rem,3.4vw,3.7rem)] leading-[0.9] tracking-wide">{t(s.title)}</h3>
            <p className="mt-2 text-base leading-snug text-paper/90">{t(s.text)}</p>
            <p className="mt-3 border-t border-white/25 pt-3 text-base font-bold leading-snug text-[#d9b46a]">{t(s.rule)}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 7. Ninety days: one result to reach each month. */
export function WOMonths() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const palettes: Palette[] = [crimson, gold, rose];
  return (
    <section aria-label={t("Your first 90 days")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="30 minutes a day" title="Your First 90 Days" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Half an hour a day is enough to move through these three months. If one month has a wedding or exams in it, take longer and carry on from the same place.")}</p>} />
      <ol className="gutter grid gap-4 lg:grid-cols-3">
        {months.map((m, k) => (
          <motion.li key={m.when} {...rise(k * 0.1, 50)} className="relative flex flex-col gap-6 overflow-hidden rounded-3xl p-6 text-paper ring-1 ring-white/10 sm:p-8">
            <PosterBackdrop palette={palettes[k]} />
            <div className="relative">
              <p className="font-serif text-2xl italic text-paper/90">{t(m.when)}</p>
              <h3 className="mt-1 flex items-end gap-3 font-display leading-[0.8] tracking-wide">
                <span className="text-[4.6rem]">{m.n}</span>
                <span className="text-[2.4rem] leading-[0.9]">{t(m.unit)}</span>
              </h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-paper/90">{t(m.text)}</p>
            </div>
            <ul className="relative space-y-2 border-t border-white/20 pt-4">
              {m.steps.map((s) => (
                <li key={s} className="flex gap-3 text-base leading-snug text-paper">
                  <Check className="mt-0.5 size-5 shrink-0" style={{ color: palettes[k].accent }} strokeWidth={3} aria-hidden /> {t(s)}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 8. Before you pay anyone: a good coach and a trap, face to face. */
export function WOJudge() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const sides = [
    { title: "A good coach", list: judge.good, palette: silver, Icon: Check, dot: "bg-[#1f9d63]" },
    { title: "A trap", list: judge.trap, palette: ember, Icon: X, dot: "bg-crimson" },
  ];
  return (
    <section aria-label={t("How to judge a coach or an earn from home offer")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Me included" title="Before You Pay Anyone" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("If the money comes from people joining under you, walk away, however convincing the meeting was.")}</p>} />
      <div className="gutter grid gap-4 lg:grid-cols-2 lg:gap-0">
        {sides.map(({ title, list, palette, Icon, dot }, k) => (
          <motion.div key={title} {...rise(k * 0.1, 40)} className={`relative overflow-hidden rounded-3xl p-6 text-paper ring-1 ring-white/10 sm:p-10 ${k ? "lg:rounded-l-none" : "lg:rounded-r-none"}`}>
            <PosterBackdrop palette={palette} />
            <h3 className="relative font-display text-[clamp(2.4rem,4.6vw,4.6rem)] uppercase leading-[0.9] tracking-wide">{t(title)}</h3>
            <ul className="relative mt-6 space-y-4">
              {list.map((x) => (
                <li key={x} className="flex items-start gap-4 text-base leading-relaxed">
                  <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full ${dot}`}>
                    <Icon className="size-4 text-white" strokeWidth={3} />
                  </span>
                  <span className="pt-0.5">{t(x)}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* 9. The course, with the words of the one learner on this page who runs a home food business. */
export function WOCourse() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const vanita = reviews.find((r) => r.name === "Vanita Kanade");
  return (
    <section aria-labelledby="course-title" className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper lg:flex lg:min-h-[100svh] lg:items-center">
        <div className="relative h-[24rem] sm:h-[32rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 144vw, 100vw" quality={90} className="object-cover object-[68%_30%] lg:object-[30%_25%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-50% lg:bg-[linear-gradient(to_right,#07070a_8%,rgba(7,7,10,0.85)_40%,rgba(7,7,10,0)_68%)]" />
        </div>
        <motion.div {...rise(0, 40)} className="gutter relative pb-14 lg:max-w-[58%] lg:py-28">
          {vanita && (
            <figure className="flex items-center gap-4 sm:gap-6">
              {vanita.avatar && <Image src={vanita.avatar} alt={photoAlt(vanita.avatar)} width={112} height={112} quality={90} className="size-20 shrink-0 rounded-full object-cover ring-2 ring-white/30 lg:size-24" />}
              <div>
                <blockquote className="font-serif text-[clamp(1.4rem,2.2vw,2.1rem)] italic leading-snug">&ldquo;{t("It provided clear mentorship and direction for growing my business.")}&rdquo;</blockquote>
                <figcaption className="mt-2 text-base text-paper/80">
                  <strong className="text-paper">{t("Vanita Kanade")}</strong>, {t("home food business")}
                </figcaption>
              </div>
            </figure>
          )}
          <h2 id="course-title" className="mt-9 font-display text-[clamp(2.4rem,6vw,5rem)] uppercase leading-[0.9] tracking-wide">
            {t("Business 1.0")} <span className="block text-[#ff3d5a]">{t("₹999, once")}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/90">{t("15 modules in Marathi, about 3 hours in short lessons. Worksheets and an Excel cash sheet come with it. Access is for life, so a wedding season or school exams never cost you the course.")}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/courses/business-1.0" className="sb-slide-btn inline-flex min-h-14 items-center gap-2 rounded-full px-8 text-sm font-bold text-white">
              {t("See the course")} <ArrowRight className="size-5" aria-hidden />
            </Link>
            <Link href="/courses/sales-marketing" className="inline-flex min-h-11 items-center text-base font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white">
              {t("Need more buyers? Sales & Marketing")}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function WOFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions from women owners")} className="pt-16 lg:pt-24">
      <Faq items={woFaqs} kicker="Time, family, paperwork" title="Questions Women Ask Us" intro="Time, family, licences and when to grow out of the kitchen." />
    </section>
  );
}
