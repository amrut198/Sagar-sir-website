"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, CloudFog, Dices, Layers, RotateCw, Timer, X, type LucideIcon } from "lucide-react";
import { courses, crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import CourseCard from "@/components/home/sections/CourseCard";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, useFinePointer } from "@/components/home/sections/sectionFx";
import { useDesktopLayout } from "@/components/home/fx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";
import { ask, canChange, cannotChange, coFaqs, pillars } from "./data";

/* 4. The method: three tall photos side by side, one word on each. The one you point at opens wide. */
export function COMethod() {
  const { t } = useLanguage();
  const { reduced } = useRise();
  const desktop = useDesktopLayout();
  const [open, setOpen] = useState(0);
  return (
    <section aria-label={t("The coaching method")} className="pt-24">
      <SectionHeading kicker="The method, in order" title="Three Things, One After Another" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("A daily report does little for a shop whose prices are wrong. So the order matters.")}</p>} />
      <ol className="gutter flex flex-col gap-4 lg:h-[41rem] lg:flex-row lg:gap-3">
        {pillars.map((p, k) => {
          const on = !desktop || open === k;
          return (
            <motion.li
              key={p.title}
              className="relative min-w-0 lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ flexGrow: desktop ? (open === k ? 2.3 : 1) : undefined }}
              initial={{ opacity: 0, y: reduced ? 0 : 90 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-6% 0px" }}
              transition={{ duration: 0.9, delay: reduced ? 0 : k * 0.13, ease: EASE }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(k)}
            >
              <button type="button" disabled={!desktop} aria-expanded={on} onFocus={() => setOpen(k)} onClick={() => setOpen(k)} className="relative block h-[38rem] w-full overflow-hidden rounded-3xl bg-black text-left ring-1 ring-white/10 lg:h-full">
                <span className="absolute inset-x-0 top-0 block h-[25rem] lg:h-full">
                  <Image src={p.photo} alt={photoAlt(p.photo)} fill sizes="(max-width: 1024px) 100vw, 60vw" quality={90} className={`object-cover transition duration-700 ${on ? "" : "brightness-[0.55] grayscale"}`} style={{ objectPosition: p.position }} />
                </span>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black from-36% via-black/60 via-48% to-transparent to-62% lg:from-8% lg:via-black/65 lg:via-35% lg:to-65%" />
                <span aria-hidden className={`absolute inset-x-0 bottom-0 h-2 origin-left bg-crimson transition-transform duration-700 ${on ? "scale-x-100" : "scale-x-0"}`} />
                <span className="absolute inset-x-0 bottom-0 block p-6 pb-9 sm:p-8 sm:pb-11">
                  <span className="block font-serif text-2xl italic text-[#ff8496]">{t(p.first)}</span>
                  <span className={`${on ? "pillar-on" : "pillar-off"} block origin-bottom-left font-display text-[4.6rem] leading-[0.86] tracking-wide text-paper transition-[font-size] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-[6rem] ${on ? "lg:text-[7rem]" : "lg:text-[3.3rem]"}`}>{t(p.title)}</span>
                  <span className={`grid transition-[grid-template-rows,opacity] duration-700 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="block overflow-hidden lg:w-[30rem] lg:max-w-[calc(100vw-8rem)]">
                      <span className="block pt-4 text-lg leading-snug text-paper sm:text-xl">{t(p.line)}</span>
                      <span className="mt-4 flex flex-wrap gap-2">
                        {p.points.map((x) => (
                          <span key={x} className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-bold text-[#0b0a0d]">
                            <Check className="size-4 text-crimson" strokeWidth={3} aria-hidden /> {t(x)}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* 5. What coaching can and cannot change: four flip cards, before on the front and after on the back, like the home page's 3 Pathways. */
const changeLook: { palette: Palette; icon: LucideIcon }[] = [
  { palette: ember, icon: Dices },
  { palette: gold, icon: CloudFog },
  { palette: rose, icon: Timer },
  { palette: silver, icon: Layers },
];

function ChangeCard({ i }: { i: number }) {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const { reduced } = useRise();
  const [flipped, setFlipped] = useState(false);
  const c = canChange[i];
  const { palette, icon: Icon } = changeLook[i];
  const face = "absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 text-left [backface-visibility:hidden]";
  return (
    <motion.li
      className="h-[410px] [perspective:1400px]"
      initial={{ opacity: 0, y: reduced ? 0 : 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.12, ease: EASE }}
      onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}
    >
      <motion.button
        type="button"
        aria-pressed={flipped}
        aria-label={`${t("Before")}: ${t(c.before)}. ${t("After")}: ${t(c.after)}. ${t(c.text)}`}
        onClick={() => setFlipped((f) => !f)}
        className="relative block h-full w-full rounded-2xl [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}
      >
        <span className={`${face} ring-1 ring-white/10`} style={{ background: `radial-gradient(120% 70% at 20% 0%, ${palette.via} 0%, ${palette.from} 50%, ${palette.to} 100%)` }}>
          <Icon aria-hidden className="absolute -right-8 -top-8 size-52 text-white/[0.09]" strokeWidth={1.1} />
          <span className="relative self-start rounded-full bg-black/40 px-3 py-1.5 text-sm font-bold text-paper ring-1 ring-white/15">{t("Today")}</span>
          <span className="relative mt-auto block font-display text-[clamp(2.7rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide text-paper">{t(c.before)}</span>
          <span className="relative mt-5 flex items-center gap-2 text-sm font-semibold text-paper/80">
            <RotateCw className="size-4" aria-hidden /> {t(fine ? "Hover to see it change" : "Tap to see it change")}
          </span>
        </span>
        <span className={`${face} ring-1 ring-[#ff3d5a]/50 [transform:rotateY(180deg)]`}>
          <PosterBackdrop palette={crimson} />
          <span className="relative grid size-12 place-items-center rounded-full bg-paper text-crimson">
            <Check className="size-6" strokeWidth={3} aria-hidden />
          </span>
          <span className="relative mt-auto block font-serif text-xl italic text-[#ff9aa8]">{t("With a coach")}</span>
          <span className="relative mt-1 block font-display text-[clamp(2.7rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide text-paper">{t(c.after)}</span>
          <span className="relative mt-3 block text-base leading-relaxed text-paper/90">{t(c.text)}</span>
        </span>
      </motion.button>
    </motion.li>
  );
}

export function COChange() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What coaching can and cannot change")} className="pt-24">
      <SectionHeading kicker="Before you pay any coach" title="What Coaching Can and Can't Do" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Turn each card to see what changes.")}</p>} />
      <div className="gutter">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {canChange.map((c, i) => (
            <ChangeCard key={c.before} i={i} />
          ))}
        </ul>
        <motion.div {...rise(0.1)} className="mt-4 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/12 lg:flex lg:items-center lg:gap-10 lg:px-8">
          <p className="shrink-0 font-serif text-2xl italic text-bone">{t("No coach can fix")}</p>
          <ul className="mt-4 grid flex-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
            {cannotChange.map((x) => (
              <li key={x} className="flex items-center gap-2.5 text-base font-semibold leading-snug text-bone">
                <X className="size-5 shrink-0 text-crimson-2" strokeWidth={2.5} aria-hidden /> {t(x)}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

/* 6. Ways to work together: the home page's course posters on a pinned track, ending with mentorship. */
export function COCourses() {
  const { t } = useLanguage();
  const order = ["business-1", "sales-marketing", "ultimate-bundle", "business-canvas"];
  const list = order.map((id) => courses.find((c) => c.id === id)).filter((c) => !!c);
  return (
    <section aria-label={t("Ways to work with Sagar")} className="pt-10">
      <PosterRail
        kicker="Ways to work together"
        title="Start Small With a Course"
        intro="Recorded lessons in Marathi you can watch at night, after closing the shop. Pay once."
        label="course"
        slides={list.map((c, i) => (
          <CourseCard key={c.id} course={c} index={i} />
        ))}
        outro={
          <Link href="/mentorship" className="group relative flex aspect-[4/5] w-[84vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl p-7 ring-1 ring-white/15 sm:aspect-[16/12] sm:w-[62vw] lg:aspect-auto lg:h-[66vh] lg:w-[38vw]">
            <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting in an armchair by an office window" fill sizes="(max-width: 1024px) 84vw, 40vw" quality={90} className="object-cover object-[27%_30%] transition-transform duration-[1.4s] group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            <span className="relative font-serif text-xl italic text-[#ff8496]">{t("Already have a team and turnover?")}</span>
            <span className="relative mt-1 font-display text-[clamp(2.6rem,4.6vw,4.4rem)] leading-[0.88] tracking-wide text-paper">{t("6-Month Mentorship")}</span>
            <span className="relative mt-3 max-w-md text-base leading-relaxed text-paper/85">{t("Six sessions, one-on-one time with Sagar and a review call every week.")}</span>
            <span className="relative mt-5 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-crimson px-6 text-sm font-bold text-white">
              {t("See the mentorship")} <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        }
      />
    </section>
  );
}

/* 7. Five questions for any coach, answered by this one: a top-5 rail like the home page's How I Help. */
export function COAsk() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const { reduced } = useRise();
  const palettes = [crimson, gold, ember, rose, silver];
  return (
    <section aria-label={t("Questions to ask any business coach")} className="pt-24">
      <SectionHeading kicker="Top 5 · ask before you pay" title="Ask Any Coach These. Ask Me First." />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter mb-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto">
          {ask.map((c, i) => (
            <motion.div
              key={c.q}
              className="group relative flex h-[380px] shrink-0 snap-start items-end sm:h-[430px]"
              initial={{ opacity: 0, x: reduced ? 0 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}
            >
              <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(13rem, 29vw, 22rem)" }}>
                {i + 1}
              </span>
              <div className="relative z-10 flex h-[88%] w-[230px] flex-col overflow-hidden rounded-xl p-5 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[270px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={palettes[i]} />
                </div>
                <h3 className="relative mt-auto font-display text-[2rem] leading-[0.94] tracking-wide text-paper sm:text-[2.3rem]">{t(c.q)}</h3>
                <p className="relative mt-4 border-t border-white/20 pt-4 text-base font-semibold leading-snug text-paper/90">
                  <span className="block font-serif text-lg font-normal italic text-[#ff8496]">{t("Sagar")}</span>
                  {t(c.a)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function COFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Coaching questions")} className="pt-24">
      <Faq items={coFaqs} kicker="Straight answers" title="Coaching Questions" intro="Fees, results and what is expected from you." />
    </section>
  );
}
