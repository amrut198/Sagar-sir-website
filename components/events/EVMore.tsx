"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, Mail, RotateCcw, X } from "lucide-react";
import { gold } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useLanguage } from "@/app/i18n";
import { useRise } from "@/components/mentorship/MT";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { evFaqs, host, judge, question } from "./data";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function Slider({ label, value, show, min = 0, max, step, onChange }: { label: string; value: number; show: string; min?: number; max: number; step: number; onChange: (n: number) => void }) {
  return (
    <label className="block border-t border-white/20 pt-4">
      <span className="flex items-baseline justify-between gap-4 text-base">
        {label} <span className="font-display text-3xl leading-none tracking-wide">{show}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(e) => onChange(Number(e.target.value))} className="h-11 w-full cursor-pointer accent-[#d9b46a]" />
    </label>
  );
}

/* 5. The arithmetic: starts from the content's example, a garment shop with ₹8,000 of sales a day. */
export function EVCost() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [sales, setSales] = useState(8000);
  const [margin, setMargin] = useState(25);
  const [fee, setFee] = useState(0);
  const [travel, setTravel] = useState(600);
  const total = (sales * margin) / 100 + fee + travel;
  return (
    <section aria-label={t("What a day away costs you")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Do this before you register" title="Is It Worth a Day Away?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("The fee is only one part of the cost. You may also close the shop or miss a day of orders. We have started with a garment shop in Kolhapur that sells ₹8,000 a day and keeps about a quarter of it. Put in your own numbers.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate grid gap-8 overflow-hidden rounded-2xl p-5 text-paper ring-1 ring-white/10 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16 lg:p-12">
          <PosterBackdrop palette={gold} />
          <div className="relative" aria-live="polite">
            <p className="font-serif text-2xl italic text-[#d9b46a] lg:text-3xl">{t("The day really costs you")}</p>
            <p className="mt-1 font-display text-[clamp(5rem,14vw,13rem)] leading-[0.86] tracking-wide tabular-nums">{inr(total)}</p>
            <p className="mt-4 max-w-lg text-lg leading-relaxed">
              {t("It is worth going if one idea from the day can earn you about")} <strong className="text-[#d9b46a]">{t("{price} a month").replace("{price}", inr(total / 3))}</strong> {t("for the next three months.")}
            </p>
          </div>
          <div className="relative grid gap-3">
            <Slider label={t("Your sales on a normal day")} value={sales} show={inr(sales)} min={1000} max={50000} step={1000} onChange={setSales} />
            <Slider label={t("What you keep from each ₹100")} value={margin} show={`₹${margin}`} min={5} max={70} step={5} onChange={setMargin} />
            <Slider label={t("Event fee")} value={fee} show={fee ? inr(fee) : t("Free")} max={10000} step={500} onChange={setFee} />
            <Slider label={t("Travel and food")} value={travel} show={inr(travel)} max={5000} step={100} onChange={setTravel} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* 6. Go or skip: two halves, one word each. */
export function EVJudge() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Signs an event is worth it")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Any event, ours too" title="Go, or Stay at the Shop?" />
      <div className="gutter grid gap-3 lg:grid-cols-2 lg:gap-4">
        {judge.map((j, k) => {
          const Icon = k ? X : Check;
          return (
            <motion.div key={j.word} {...rise(k * 0.1, 40)} className="relative isolate overflow-hidden rounded-2xl p-5 text-paper ring-1 ring-white/10 sm:p-8 lg:p-10">
              <PosterBackdrop palette={j.palette} />
              <h3 className="relative font-display text-[clamp(6rem,15vw,14rem)] leading-[0.82] tracking-wide">{t(j.word)}</h3>
              <p className="relative mt-5 font-serif text-2xl italic">{t(j.lead)}</p>
              <ul className="relative mt-3">
                {j.signs.map((s) => (
                  <li key={s} className="flex gap-3 border-t border-white/15 py-3 text-base leading-snug lg:text-lg">
                    <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={2.6} aria-hidden /> {t(s)}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* 7. The question: a speaker with the mic, and a 30-second clock that moves through its four parts. */
export function EVQuestion() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const [i, setI] = useState(0);
  const last = i === question.length - 1;
  return (
    <section aria-label={t("How to ask a useful question")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="When the mic reaches you" title="Ask It in 30 Seconds" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("“Sir, how to improve business?” gets a general reply. Say these four things and you get an answer for Monday.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#09070a] text-paper ring-1 ring-white/10">
          <div className="relative h-[20rem] sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[44%]">
            <Image src="/images/gallery/conclave-03.webp" alt="A host speaking into a microphone on stage at the Global Entrepreneurs Conclave in Dubai" fill sizes="(max-width: 1024px) 100vw, 44vw" quality={90} className="object-cover object-[50%_27%]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#09070a] to-transparent to-50% lg:-left-px lg:bg-gradient-to-r lg:from-3% lg:to-60%" />
          </div>
          <div className="relative -mt-16 p-5 sm:p-8 lg:mt-0 lg:w-[64%] lg:p-12">
            <p aria-hidden className="font-display text-[clamp(5.5rem,13vw,12rem)] leading-[0.8] tracking-wide tabular-nums">
              0:{question[i].at}
            </p>
            <div aria-live="polite" className="mt-6 grid lg:mt-10">
              {question.map((s, k) => (
                <div key={s.part} inert={k !== i} className={`col-start-1 row-start-1 transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] ${reduced ? "duration-0" : "duration-500"} ${k === i ? "opacity-100" : "translate-y-4 opacity-0"}`}>
                  <h3 className="font-display text-[clamp(1.8rem,3vw,3rem)] leading-none tracking-wide text-[#ff3d5a]">{t(s.part)}</h3>
                  <p className="mt-3 text-balance font-serif text-[clamp(1.75rem,3.4vw,3.4rem)] leading-[1.1]">“{t(s.say)}”</p>
                </div>
              ))}
            </div>
            <div role="group" aria-label={t("Four parts of the question")} className="mt-8 grid grid-cols-4 gap-2 lg:mt-12">
              {question.map((s, k) => (
                <button key={s.part} type="button" aria-pressed={k === i} aria-label={`${k + 1}: ${t(s.part)}`} onClick={() => setI(k)} className="group min-h-14 text-left">
                  <span className="block h-1.5 overflow-hidden rounded-full bg-white/20">
                    <span className={`block h-full origin-left bg-crimson transition-transform ${reduced ? "duration-0" : "duration-500"} ${k <= i ? "scale-x-100" : "scale-x-0"}`} />
                  </span>
                  <span className={`mt-3 block text-sm font-semibold leading-tight transition-colors lg:text-base ${k === i ? "text-paper" : "text-haze group-hover:text-paper"}`}>{t(s.short)}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setI(last ? 0 : i + 1)} className="mt-6 inline-flex min-h-14 items-center gap-3 rounded-full bg-paper px-7 text-base font-bold text-[#0b0a0d] transition hover:bg-white">
              {t(last ? "Hear it again" : "What to say next")} {last ? <RotateCcw className="size-5" aria-hidden /> : <ArrowRight className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">{t("Too shy to ask aloud? Write it down and hand it over in the break. Someone else in the room is probably stuck on the same thing.")}</p>
      </motion.div>
    </section>
  );
}

function Pick({ label, value, options, say, onChange }: { label: string; value: string; options: string[]; say: (v: string) => string; onChange: (v: string) => void }) {
  return (
    <span className="relative inline-block max-w-full border-b-2 border-[#ff3d5a] text-[#ff3d5a] focus-within:bg-white/10">
      <span aria-hidden>{say(value)} ▾</span>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 size-full cursor-pointer text-base opacity-0">
        {options.map((o) => (
          <option key={o} value={o}>
            {say(o)}
          </option>
        ))}
      </select>
    </span>
  );
}

/* 8. Hosting: one sentence with three choices, which becomes the email. */
export function EVHost() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [who, setWho] = useState(host.who[0]);
  const [topic, setTopic] = useState(host.topic[0]);
  const [language, setLanguage] = useState(host.language[0]);
  // In Marathi these words carry their own endings (मराठीत, कॅश फ्लोबद्दल), so they have separate lines from the plain words.
  const say = (v: string) => {
    const line = t(`host: ${v}`);
    return line.startsWith("host: ") ? v : line;
  };
  const fill = (s: string) => s.replace("{who}", say(who)).replace("{topic}", say(topic)).replace("{language}", say(language));
  const body = [t("Namaskar,"), "", fill(t("We would like Sagar to speak to {who} about {topic}, in {language}.")), "", ...["City and venue:", "Date or month:", "Number of people:", "Organisation:", "Phone:"].map(t), ""].join("\n");
  const picks: Record<string, ReactNode> = {
    "{who}": <Pick key="who" label={t("Who is the audience?")} value={who} options={host.who} say={say} onChange={setWho} />,
    "{topic}": <Pick key="topic" label={t("Which topic?")} value={topic} options={host.topic} say={say} onChange={setTopic} />,
    "{language}": <Pick key="language" label={t("Which language?")} value={language} options={host.language} say={say} onChange={setLanguage} />,
  };
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Speaking: event name, date, city")}&body=${encodeURIComponent(body)}`;
  return (
    <section aria-labelledby="ev-host-title" className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-[15rem] sm:h-[22rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image src="/images/gallery/reci-02.webp" alt="The launch of the Rural Entrepreneur's Connect Initiative on stage" fill sizes="(max-width: 1024px) 96vw, 100vw" quality={90} className="object-cover object-[50%_45%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent lg:from-[#07070a] lg:from-25% lg:via-[#07070a]/85 lg:via-60% lg:to-[#07070a]/20" />
        </div>
        <motion.div {...rise()} className="gutter relative -mt-8 pb-10 lg:mt-0 lg:pb-16 lg:pt-[20rem]">
          <h2 id="ev-host-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide">
            {t("Bring One to Your Town")}
          </h2>
          <p className="mt-5 max-w-[24ch] font-serif text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[1.2] sm:max-w-none lg:mt-6">
            {t("Come and speak to {who} about {topic} in {language}")
              .split(/(\{\w+\})/)
              .map((part) => picks[part] ?? part)}
          </p>
          <a href={mail} className="mt-7 inline-flex min-h-14 items-center gap-3 rounded-full bg-crimson px-7 text-base font-bold text-white transition hover:bg-blaze-deep lg:mt-9">
            <Mail className="size-5" aria-hidden /> {t("Write this email to us")}
          </a>
          <Link href="/speaking" className="mt-3 flex min-h-11 w-fit items-center gap-2 text-base font-bold underline decoration-white/50 underline-offset-4 hover:decoration-white">
            {t("See his talks and formats")} <ArrowRight className="size-4" aria-hidden />
          </Link>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {host.checks.map((c) => (
              <li key={c} className="flex gap-3 border-t border-white/20 py-3 text-base leading-snug">
                <Check className="mt-0.5 size-5 shrink-0 text-[#d9b46a]" strokeWidth={2.6} aria-hidden /> {t(c)}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function EVFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about events")} className="pt-16 lg:pt-24">
      <Faq items={evFaqs} kicker="Before you come" title="Questions About Events" intro="Fees, language, recording, and what to do if Pune is too far." />
    </section>
  );
}
