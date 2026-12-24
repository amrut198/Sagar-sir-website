"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import StageRow from "@/components/stages/StageRow";

/* 1. Hero: the fifth page of the stage family. The text is on the left, a large crimson 5 stands in the middle and he is on the far right, in front of it. */
export function TNHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="tn-title" className="relative isolate overflow-hidden lg:flex lg:min-h-[100svh] lg:flex-col">
      <div className="relative mt-20 h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:bottom-[5.6rem] lg:right-0 lg:top-20 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[60%]">
        <motion.span aria-hidden className="absolute bottom-[-0.09em] left-[4%] select-none font-display leading-[0.8] text-crimson [font-size:26rem] sm:left-[12%] sm:[font-size:38rem] lg:left-[4%] lg:[font-size:min(50rem,98svh)]" initial={{ y: reduced ? 0 : "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          5
        </motion.span>
        <motion.div className="absolute inset-y-0 left-[28%] right-0 pt-4 lg:left-[30%] lg:pt-6" initial={{ y: reduced ? 0 : 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
          <div className="relative size-full">
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
          </div>
        </motion.div>
      </div>

      <div className="gutter pt-8 lg:flex lg:flex-1 lg:items-center lg:pb-8 lg:pt-28">
        <div className="lg:w-[41%] lg:max-w-[35rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Business stages, 5 of 6")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="tn-title" className="mt-4 font-display text-[clamp(3.4rem,6.4vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("₹2 to ₹10 Crore")} <span className="block font-serif text-[0.62em] normal-case italic leading-[1.02] tracking-normal text-crimson-2">{t("you hired managers. Who still decides?")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 text-base leading-relaxed text-bone/85">
            {t("You pay for senior people now, and they are good at their work. Still, your phone rings through every family lunch. When you travel, things slow down until you are back.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#one-repair" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("SEE WHAT IT COSTS")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#in-writing" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("HAND OVER ONE AREA")}
            </a>
          </motion.div>
        </div>
      </div>

      <StageRow current={5} />
    </section>
  );
}

const moments = [
  { t: "10:20", d: "Tuesday", k: "The cutting machine stops.", v: "The production manager has seen this fault before. He knows the part, the shop and the price: ₹6,000." },
  { t: "10:35", d: "Tuesday", k: "He calls you, and you are on a flight.", v: "He could have bought the part himself. Last year he did that once, and he was asked why in front of everybody." },
  { t: "7:10", d: "Tuesday evening", k: "You call back and ask for two more quotations.", v: "The shops are closed by now. Half the floor has been cleaning and waiting since morning." },
  { t: "11:00", d: "Thursday", k: "The machine starts again.", v: "The part came from the first shop, at the first price." },
];

/* 2. One repair: he sits by the window, away from the floor, with the price of the part on the photo; the two days run beside it with the clock time set large. */
export function TNRepair() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What one waiting decision costs")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A modular kitchen factory, an example" title="A ₹6,000 Repair Waited Two Days" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The factory sells ₹4.2 crore a year with 38 people and four managers. The owner had gone to meet a customer in another city. Nobody did anything wrong, and that is the problem.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <motion.div {...rise(0, 40)} className="relative isolate min-h-[24rem] overflow-hidden rounded-2xl sm:min-h-[30rem]">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window" fill sizes="(max-width: 1024px) 137vw, 75vw" quality={90} className="-z-20 object-cover object-[24%_40%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/95 via-[#07070a]/30 via-35% to-transparent to-55%" />
          <div className="absolute inset-x-6 bottom-6 text-paper sm:inset-x-8 sm:bottom-8">
            <p className="font-display text-[clamp(3.4rem,5.4vw,4.6rem)] leading-none tracking-wide">{t("₹1.35 lakh")}</p>
            <p className="mt-1 max-w-sm text-base leading-snug">{t("of work went out late, while the factory waited for a yes to ₹6,000.")}</p>
          </div>
        </motion.div>
        <ol className="flex flex-col justify-between">
          {moments.map((m, i) => (
            <motion.li key={m.k} {...rise(i * 0.08)} className="grid grid-cols-[5.6rem_1fr] gap-x-4 border-t border-veil/15 py-5 sm:grid-cols-[9rem_1fr] sm:gap-x-6">
              <p className={`font-display text-[2.6rem] leading-none tracking-wide sm:text-[4rem] ${i === 3 ? "text-crimson-2" : "text-bone"}`}>
                {m.t}
                <span className="mt-1 block font-sans text-sm font-normal leading-snug tracking-normal text-mist">{t(m.d)}</span>
              </p>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-bone">{t(m.k)}</h3>
                <p className="mt-1 text-base leading-relaxed text-mist">{t(m.v)}</p>
              </div>
            </motion.li>
          ))}
          <motion.li {...rise()} className="border-t border-veil/15 pt-5 text-base leading-relaxed text-mist">
            <span className="font-semibold text-bone">{t("Think about your last trip.")}</span> {t("How many calls came only because somebody needed your yes? Write down five of them. You will use that list in a minute.")}
          </motion.li>
        </ol>
      </div>
    </section>
  );
}

const said = [
  { a: "You handle purchase from today.", b: "But show me every order before you send it.", r: "He stops comparing suppliers, because you will compare them again anyway." },
  { a: "This client is yours.", b: "I will just call them once myself.", r: "The client now calls you directly. Your manager hears about it from the client." },
  { a: "Take your own decisions.", b: "Who told you to do that?", r: "Everybody in the room heard it. For the next year they will all ask first." },
];

/* 3. Title only: his office with staff at work as one wide photo, and over its dark side three pairs of sentences, what the owner says first and what he says next. */
export function TNTitles() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Managers with a title and no authority")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The common mistake at this stage" title="They Got the Title. You Kept the Decisions." />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[58%]">
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in the office, with his team at work behind him" fill sizes="(max-width: 1024px) 96vw, 75vw" quality={90} className="object-cover object-[34%_20%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-l lg:to-55%" />
          </div>
          <ul className="px-6 pb-8 sm:px-9 lg:ml-[48%] lg:py-10 lg:pr-12">
            {said.map((s, i) => (
              <li key={s.a} className={`py-6 ${i ? "border-t border-white/20" : ""}`}>
                <p className="font-serif text-[clamp(1.6rem,2.3vw,2rem)] italic leading-[1.15]">“{t(s.a)}</p>
                <p className="mt-1 font-serif text-[clamp(1.6rem,2.3vw,2rem)] italic leading-[1.15] text-[#ff3d5a]">{t(s.b)}”</p>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/85">{t(s.r)}</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
      <motion.p {...rise()} className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("The first sentence is always sincere.")}</span> {t("The second one comes from habit, because for ten years you were the one who checked everything. Your managers believe the second sentence.")}</span></motion.p>
    </section>
  );
}

const letter = [
  { k: "The result I expect", v: "Out of every 100 kitchens, 95 leave the factory on the promised day." },
  { k: "You decide without asking me", v: "Repairs and parts up to ₹15,000. Two hours of overtime. Who works on which line. Sending back bad material." },
  { k: "Please ask me first", v: "New machines. Hiring somebody or letting somebody go. Anything that changes a customer’s price or date." },
  { k: "When we talk about it", v: "Every Monday at ten, for twenty minutes, with the numbers in front of us." },
  { k: "What I will stop doing", v: "I will not give orders to your people. If they call me, I will send them back to you." },
];

/* 4. The handover letter: one pale typed sheet on a dark crimson panel, signed by both, with the advice for writing it in the space beside. */
export function TNLetter() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Hand over one area in writing")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The one thing to fix" title="Hand Over One Area, in Writing" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Not all four. Choose the area where the manager is strongest and where most of your five calls came from. Then write one page like this, and sign it together.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate grid gap-8 overflow-hidden rounded-2xl p-4 text-paper sm:p-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14 lg:p-12">
          <PosterBackdrop palette={crimson} className="-z-10" />
          <article aria-label={t("A sample handover letter")} className="rounded-sm bg-paper p-6 text-[#0b0a0d] sm:p-10">
            <p className="text-sm text-[#0b0a0d]/70">{t("Sample. Change every figure to your own.")}</p>
            <h3 className="mt-3 font-serif text-[clamp(1.9rem,3vw,2.6rem)] italic leading-[1.1]">{t("From the first of April, production is yours.")}</h3>
            <dl className="mt-6">
              {letter.map((l) => (
                <div key={l.k} className="grid gap-x-6 gap-y-1 border-t border-[#0b0a0d]/20 py-3.5 sm:grid-cols-[11rem_1fr]">
                  <dt className="text-base font-bold leading-snug">{t(l.k)}</dt>
                  <dd className="text-base leading-relaxed">{t(l.v)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <p className="border-t border-[#0b0a0d]/60 pt-2">{t("Owner")}</p>
              <p className="border-t border-[#0b0a0d]/60 pt-2">{t("Production manager")}</p>
            </div>
          </article>
          <div className="flex flex-col justify-center gap-7 px-2 pb-3 sm:px-0 sm:pb-0">
            {[
              { k: "Write the result, and leave the method to them.", v: "He may plan the week differently from you. If 95 kitchens leave on time, it does not matter." },
              { k: "Set the limit a little higher than is comfortable.", v: "If ₹15,000 makes you slightly nervous, it is about right. At ₹2,000 he will still call you every day." },
              { k: "Tell the whole team on the same day.", v: "Read it out with both of you standing there. Otherwise people will go on calling you, and he cannot say no to them." },
            ].map((n) => (
              <div key={n.k}>
                <h3 className="text-lg font-semibold leading-snug">{t(n.k)}</h3>
                <p className="mt-1.5 text-base leading-relaxed text-paper/85">{t(n.v)}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const weeks: { when: string; k: string; v: string; chips: string[]; img: string; pos: string }[] = [
  { when: "Weeks 1 to 3", k: "Ask me first", v: "They bring you the problem together with their own answer. You say yes, or you ask one question. Do not give your answer first, even when you know it.", chips: ["Their answer comes first", "Most replies are “go ahead”"], img: "/images/course-linkedin.webp", pos: "45% 18%" },
  { when: "Weeks 4 to 6", k: "Tell me after", v: "They decide inside the limit and send you one message in the evening. You read it and do not correct small things. Keep a note of what you would have done differently.", chips: ["One message a day", "Your notes wait for Monday"], img: "/images/course-canvas.webp", pos: "50% 20%" },
  { when: "Weeks 7 to 12", k: "Monday only", v: "The evening message stops. You see the numbers once a week and nothing in between, unless something crosses the limit. These weeks are harder for you than for them.", chips: ["One review a week", "Calls only above the limit"], img: "/images/sagar-about.webp", pos: "45% 22%" },
  { when: "After week 12", k: "The next area", v: "Open your notes from week four. Most of the differences did not matter to any customer. Now raise the first manager’s limit, and write the same page for the second one.", chips: ["Raise the first limit", "Write the second page"], img: "/images/course-bundle.webp", pos: "36% 30%" },
];

/* 5. Twelve weeks: the home page's "4 Seasons". One large row per step; the open one fills with colour and shows its photo. */
export function TNWeeks() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <section aria-label={t("The first twelve weeks")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Let go slowly" title="The First Twelve Weeks" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("If you give everything on one day, you will take it back in a week. Move in steps, and stay on each step until it feels boring.")}</p>} />
      <ol className="gutter" onPointerLeave={() => window.clearTimeout(timer.current)}>
        {weeks.map((w, i) => {
          const on = open === i;
          return (
            <motion.li
              key={w.k}
              className="border-t border-veil/15 last:border-b"
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, delay: reduced ? 0 : i * 0.08, ease: EASE }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                window.clearTimeout(timer.current);
                timer.current = window.setTimeout(() => setOpen(i), 140);
              }}
            >
              <h3>
                <button type="button" aria-expanded={on} aria-controls={`tn-week-${i}`} onClick={() => setOpen(i)} className="flex w-full items-center gap-4 py-5 text-left sm:gap-8 sm:py-6">
                  <span className={`relative block min-w-0 flex-1 font-display text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.9] tracking-wide transition-opacity ${on ? "" : "opacity-70"}`}>
                    <span className="text-outline block" style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 65%, transparent)" }}>{t(w.k)}</span>
                    <motion.span aria-hidden className="absolute inset-0 block text-crimson-2" initial={false} animate={{ clipPath: on ? "inset(-20% 0% -20% 0%)" : "inset(-20% 100% -20% 0%)" }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}>{t(w.k)}</motion.span>
                  </span>
                  <span className={`shrink-0 text-right text-sm sm:text-base ${on ? "text-bone" : "text-mist"}`}>{t(w.when)}</span>
                  <span aria-hidden className={`hidden size-12 shrink-0 place-items-center rounded-full border transition duration-500 sm:grid ${on ? "rotate-45 border-crimson bg-crimson text-white" : "border-veil/30 text-bone"}`}>
                    <ArrowUpRight className="size-5" />
                  </span>
                </button>
              </h3>
              <div id={`tn-week-${i}`} className={`grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${on ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-6 pb-8 md:flex-row md:items-center md:gap-10">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl md:w-[24rem]">
                      <Image src={w.img} alt={photoAlt(w.img)} fill sizes="(max-width: 768px) 100vw, 26rem" quality={90} style={{ objectPosition: w.pos }} className="object-cover" />
                    </div>
                    <div className="max-w-2xl">
                      <p className="text-lg leading-relaxed text-bone sm:text-xl">{t(w.v)}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {w.chips.map((c) => (
                          <li key={c} className="inline-flex items-center gap-2 rounded-full border border-veil/20 px-3.5 py-1.5 text-sm font-semibold text-bone"><Check className="size-4 text-crimson-2" aria-hidden />{t(c)}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
