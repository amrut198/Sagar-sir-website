"use client";

import { useLanguage } from "@/app/i18n";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";

/* 1. Hero: a real photo from a technology event, uncovered on the right. The title stands on the dark side and crosses its edge; his work in AI is one ruled line below. */
export function AIHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const up = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 26 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="ai-title" className="relative isolate overflow-hidden bg-[#07070a] text-paper">
      <div className="relative lg:min-h-[min(48rem,100svh)]">
        <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
          <Image src="/images/gallery/people-04.webp" alt="Sagar Babar taking a selfie with Marc Benioff of Salesforce at the Dreamforce event" fill priority sizes="(max-width: 1024px) 100vw, 60vw" quality={90} className="object-cover object-[45%_40%] lg:object-[52%_40%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-transparent via-35% to-black/30 lg:hidden" />
          <span aria-hidden className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/85 to-transparent" />
          <span aria-hidden className="absolute inset-y-0 left-0 hidden w-[36%] bg-gradient-to-r from-[#07070a] to-transparent lg:block" />
        </div>
        <div className="gutter relative -mt-5 pb-10 lg:mt-0 lg:flex lg:min-h-[min(48rem,100svh)] lg:flex-col lg:justify-center lg:pb-16 lg:pt-28">
          <motion.h1 {...up(0.05)} id="ai-title" className="font-display uppercase leading-[0.84] tracking-wide" style={{ fontSize: "clamp(3.4rem, 8.2vw, 7.8rem)" }}>
            <span className="block text-[0.36em] leading-none text-[#ff3d5a]">{t("AI for small business in Marathi")}</span>{" "}
            <span className="hero-line mt-3 block">{t("Brief it.")}</span>{" "}
            <span className="hero-line block">{t("Check it.")}</span>{" "}
            <span className="hero-line block">{t("Send it.")}</span>
          </motion.h1>
          <motion.p {...up(0.18)} className="mt-6 max-w-md text-base leading-relaxed text-paper/90">{t("You answer the same five questions on WhatsApp every day, and the festival post is still not written. An AI tool can write a first draft of both in a few minutes. You correct it and send it. This page helps you with the first one now.")}</motion.p>
          <motion.div {...up(0.28)} className="mt-7 flex flex-wrap gap-3">
            <a href="#request" className="inline-flex min-h-12 items-center rounded-full bg-crimson px-7 text-sm font-bold text-white transition hover:bg-blaze-deep">{t("Write my first request")}</a>
            <a href="#plan" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 text-sm font-bold text-paper transition hover:border-paper">{t("See the 30-day plan")}</a>
          </motion.div>
        </div>
      </div>
      <div className="gutter relative">
        <p className="pb-4 text-sm text-haze lg:text-right">{t("With Marc Benioff of Salesforce, at Dreamforce")}</p>
        <dl className="grid border-t border-white/20 sm:grid-cols-3">
          {[["Comsense Technologies", "Co-founder, President and Chief AI Officer"], ["MEDC", "Head of AI and IT at the Maharashtra Economic Development Council"], ["This page", "For shops, clinics, classes and small teams with 15 to 30 minutes a day"]].map(([k, v]) => (
            <div key={k} className="border-b border-white/20 py-5 sm:border-b-0 sm:pr-8"><dt className="text-lg font-semibold text-paper">{t(k)}</dt><dd className="mt-1 text-base leading-relaxed text-haze">{t(v)}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const changes = [
  ["“Greetings, valued customer”", "Nobody in the shop talks like this. It became “Hello”."],
  ["“comprehensive inspection”", "Four plain words tell more: brakes, tyres, chain and battery."],
  ["“20% discount”", "AI invented this offer. There was only one price, so it went out."],
  ["“at your earliest convenience”", "Now there is a last date, and a clear next step."],
];

/* 3. Three stages of one message: the first answer, what the owner changed in four ruled notes, and the version that was sent on a crimson panel. */
export function AIDraft() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("From the first answer to the final message")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The first answer is a draft" title="What the Owner Changed" aside={<p className="max-w-xl text-base leading-relaxed text-mist">{t("A made-up two-wheeler garage in Satara wants to tell its customers about a check-up before the monsoon. It takes four small corrections.")}</p>} />
      <div className="gutter grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)] lg:gap-0">
        <div className="border-t-2 border-veil/25 py-6 lg:pr-9">
          <h3 className="text-lg font-semibold text-mist">{t("AI wrote")}</h3>
          <p className="mt-4 text-base leading-[1.85] text-mist">{t("Greetings, valued customer! As the monsoon season approaches, we are delighted to offer a comprehensive inspection of your vehicle at a special price of ₹399, with a 20% discount for loyal customers. Our skilled technicians are committed to excellence. Kindly book your slot at your earliest convenience.")}</p>
        </div>
        <div className="border-t-2 border-bone py-6 lg:border-l lg:border-l-veil/15 lg:px-9">
          <h3 className="text-lg font-semibold text-bone">{t("The owner changed")}</h3>
          <ol className="mt-2">{changes.map(([a, b]) => <li key={a} className="border-b border-veil/15 py-3.5 text-base leading-relaxed last:border-b-0"><strong className="block font-semibold text-bone">{t(a)}</strong><span className="text-mist">{t(b)}</span></li>)}</ol>
        </div>
        <div className="rounded-2xl bg-crimson p-6 text-white sm:p-8 lg:-mt-6">
          <h3 className="text-lg font-semibold">{t("The shop sent")}</h3>
          <p className="mt-4 text-[1.2rem] leading-[1.7]">{t("Hello! The rains are close. Bring your bike for a monsoon check-up: brakes, tyres, chain and battery, all for ₹399. We are doing this from 1 to 15 June. Pickup is free within 5 km. Reply with a day and we will book it for you.")}</p>
          <p className="mt-6 border-t border-white/30 pt-4 text-base leading-relaxed">{t("Shorter, true, and in the shop’s own voice. That part is always your job.")}</p>
        </div>
      </div>
      <p className="gutter mt-7 max-w-4xl text-base leading-relaxed text-mist">{t("Talk to it the way you talk to a new helper on the first day. “Shorter.” “Remove the discount.” “Add that pickup is free within 5 km.” The second and third answers are usually much better.")} {t("If you want AI to answer customers by itself on WhatsApp, read")} <Link href="/blogs/whatsapp-business-ai-india-setup-small-shop" className="font-semibold text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("how to set up WhatsApp Business AI")}</Link>{t(" first.")}</p>
    </section>
  );
}
