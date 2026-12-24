"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Calculator, Flag, LayoutGrid, Lightbulb, Megaphone, RotateCw, Search, UsersRound, type LucideIcon } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import Reviews from "@/components/home/sections/Reviews";
import { useLanguage } from "@/app/i18n";
import { business1 as page } from "./business-1";

const weekPalettes: Palette[] = [crimson, gold, silver];

function useRise() {
  const reduced = useReducedMotionPref();
  return {
    reduced,
    rise: (delay = 0) => ({
      initial: { opacity: 0, y: reduced ? 0 : 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-6% 0px" },
      transition: { duration: 0.8, delay: reduced ? 0 : delay, ease: EASE },
    }),
  };
}

/* The teacher: a wide cinematic photo with what he built over it, then the story beside the credentials. */
export function B1Teacher() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const who = page.teacher;
  const [p1, p2, ...rest] = who.paragraphs;
  return (
    <section aria-label={t("Who is teaching you")} className="pt-20">
      <SectionHeading kicker={who.kicker} title={who.title} />
      <div className="gutter">
        <motion.figure
          className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:aspect-[16/9] lg:aspect-[21/9]"
          initial={{ clipPath: reduced ? "inset(0% 0% 0% 0% round 16px)" : "inset(12% 8% 12% 8% round 24px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar in his office" fill sizes="100vw" quality={90} className="object-cover object-[35%_40%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <p className="max-w-3xl font-serif text-[clamp(1.7rem,3.6vw,3.2rem)] italic leading-[1.1] text-paper">&ldquo;{t(p2)}&rdquo;</p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.24em] text-haze">{t("Sagar Babar")} · {t("Co-founder, Comsense Technologies")}</p>
          </figcaption>
        </motion.figure>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="space-y-5">
            {[p1, ...rest].map((p, i) => (
              <motion.p key={p} {...rise(i * 0.08)} className="max-w-[62ch] text-base leading-relaxed text-bone/80 sm:text-lg">
                {t(p)}
              </motion.p>
            ))}
          </div>
          <motion.ul {...rise(0.1)} className="grid gap-px self-start overflow-hidden rounded-xl bg-veil/10">
            {who.chips.map((c) => (
              <li key={c} className="flex items-center gap-3 bg-ink-2 px-5 py-4 text-sm font-semibold text-bone">
                <span className="size-2 shrink-0 rounded-full bg-crimson-2" aria-hidden /> {t(c)}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

/* Flip card in the home "3 Pathways" style: palette front with a glowing icon, dark back with the detail and a link. */
type PathwayCardProps = {
  index: number;
  label: string;
  tag: string;
  icon: LucideIcon;
  palette: Palette;
  title: string;
  backKicker: string;
  backText: string;
  ctaLead: string;
  ctaLabel: string;
  ctaHref: string;
  height: string;
};

function PathwayCard({ index, label, tag, icon: Icon, palette, title, backKicker, backText, ctaLead, ctaLabel, ctaHref, height }: PathwayCardProps) {
  const { t } = useLanguage();
  const hue = palette.accent;
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.div
      className={`relative h-[380px] [perspective:1400px] ${height}`}
      initial={{ opacity: 0, y: reduced ? 0 : 90 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: reduced ? 0 : index * 0.16, ease: EASE }}
      onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${t(title)} ${t(backText)}`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative h-full w-full cursor-pointer rounded-2xl outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-crimson-2"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.85, ease: EASE }}
      >
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 [backface-visibility:hidden] sm:p-7"
          style={{ background: `radial-gradient(120% 70% at 20% 0%, ${palette.via} 0%, ${palette.from} 50%, ${palette.to} 100%)` }}
        >
          <div aria-hidden className="absolute -right-20 -top-20 size-64 rounded-full blur-3xl" style={{ background: hue, opacity: 0.22 }} />
          <div aria-hidden className="absolute inset-0 opacity-[0.15] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
          <div className="relative flex items-center justify-between gap-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>
              {t(label)}
            </span>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em] text-paper/70">{t(tag)}</span>
          </div>
          <motion.span
            className="relative mt-8 grid size-16 place-items-center rounded-2xl"
            style={{ background: `${hue}1f`, color: hue, boxShadow: `inset 0 0 0 1px ${hue}55, 0 0 40px ${hue}40` }}
            animate={reduced ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          >
            <Icon className="size-7" strokeWidth={1.7} />
          </motion.span>
          <div className="relative mt-auto">
            <h3 className="font-display text-[clamp(1.8rem,2.4vw,2.5rem)] leading-[0.95] tracking-wide text-paper">{t(title)}</h3>
            <span className="mt-5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-haze">
              <RotateCw className="size-3.5" strokeWidth={2} aria-hidden />
              {t(fine ? "Hover to see more" : "Tap to see more")}
            </span>
          </div>
        </div>

        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl bg-ink-2 p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7"
          style={{ boxShadow: `inset 0 0 0 1px ${hue}66, 0 30px 80px -30px ${hue}80` }}
        >
          <div aria-hidden className="absolute -bottom-24 -left-16 size-72 rounded-full blur-3xl" style={{ background: hue, opacity: 0.16 }} />
          <div className="relative flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl" style={{ background: `${hue}1f`, color: hue }} aria-hidden>
              <Icon className="size-5" strokeWidth={1.8} />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: hue }}>
              {t(backKicker)}
            </span>
          </div>
          <p className="relative mt-6 font-serif text-[clamp(1.3rem,1.8vw,1.7rem)] italic leading-[1.22] text-bone">&ldquo;{t(backText)}&rdquo;</p>
          <div className="relative mt-auto">
            <p className="mb-4 text-sm leading-relaxed text-mist">{t(ctaLead)}</p>
            <a
              href={ctaHref}
              onClick={(e) => e.stopPropagation()}
              tabIndex={flipped ? 0 : -1}
              className="group/cta inline-flex min-h-11 items-center gap-2 rounded-md px-5 text-sm font-bold text-[#0b0a0d] transition hover:brightness-110"
              style={{ background: hue }}
            >
              {t(ctaLabel)}
              <span className="transition-transform group-hover/cta:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* The rising growth line drawn behind a row of pathway cards. */
function GrowthLine({ id }: { id: string }) {
  const reduced = useReducedMotionPref();
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-[var(--gutter)] bottom-6 hidden h-[78%] w-[calc(100%-2*var(--gutter))] lg:block" viewBox="0 0 1000 400" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ff7a45" />
          <stop offset="0.5" stopColor="#d9b46a" />
          <stop offset="1" stopColor="#ff3d5a" />
        </linearGradient>
      </defs>
      <motion.path
        d="M 20 380 C 240 370, 320 280, 500 240 S 800 70, 985 20"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: reduced ? 1 : 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 0.55 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 2, delay: 0.6, ease: EASE }}
      />
    </svg>
  );
}

/* 3. The problem: four flip cards in a rising staircase, each pointing to the module that fixes it. */
const basics: { palette: Palette; icon: LucideIcon; tag: string; fix: string }[] = [
  { palette: ember, icon: Search, tag: "Idea", fix: "Module 03 · Market Research" },
  { palette: gold, icon: Calculator, tag: "Numbers", fix: "Module 09 · Cash Flow" },
  { palette: rose, icon: UsersRound, tag: "Team", fix: "Module 07 · Team Building" },
  { palette: crimson, icon: Megaphone, tag: "Customers", fix: "Modules 11 and 12 · Marketing, Sales" },
];
const fourHeights = ["lg:h-[380px]", "lg:h-[420px]", "lg:h-[460px]", "lg:h-[500px]"];

export function B1Problem() {
  const { t } = useLanguage();
  const p = page.problem;
  return (
    <section aria-label={t("The problem")} className="pt-24">
      <SectionHeading kicker="4 missing basics" title={p.title} aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(p.intro)}</p>} />
      <div className="gutter relative">
        <GrowthLine id="basicsGrowth" />
        <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
          {p.items.map((it, i) => (
            <PathwayCard
              key={it.title}
              index={i}
              label={`Missing basic 0${i + 1}`}
              tag={basics[i].tag}
              icon={basics[i].icon}
              palette={basics[i].palette}
              title={it.title}
              backKicker="What goes wrong"
              backText={it.text}
              ctaLead="Business 1.0 fixes this in"
              ctaLabel={basics[i].fix}
              ctaHref="#modules"
              height={fourHeights[i]}
            />
          ))}
        </div>
      </div>
      <p className="gutter mt-10 font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic leading-snug text-bone">{t(p.close)}</p>
    </section>
  );
}

/* The three-week plan: three rising pathway cards, one per week. */
const weekIcons: LucideIcon[] = [Lightbulb, LayoutGrid, Flag];
const threeHeights = ["md:h-[460px] lg:h-[400px]", "md:h-[460px]", "md:h-[460px] lg:h-[520px]"];

export function B1StudyPlan() {
  const { t } = useLanguage();
  const s = page.studyPlan;
  return (
    <section aria-label={t("A three-week way to study it")} className="pt-24">
      <SectionHeading kicker="3 weeks" title="A Three-Week Way to Study It" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t(s.intro)}</p>} />
      <div className="gutter relative">
        <GrowthLine id="weeksGrowth" />
        <div className="relative grid gap-5 md:grid-cols-3 lg:items-end lg:gap-6">
          {s.weeks.map((w, i) => {
            const [range, name] = w.title.split("·").map((x) => x.trim());
            return (
              <PathwayCard
                key={w.label}
                index={i}
                label={w.label}
                tag={range}
                icon={weekIcons[i]}
                palette={weekPalettes[i]}
                title={name}
                backKicker={`${w.label} plan`}
                backText={w.text}
                ctaLead={`This week covers ${range.toLowerCase()}.`}
                ctaLabel="See the modules"
                ctaHref="#modules"
                height={threeHeights[i]}
              />
            );
          })}
        </div>
      </div>
      <p className="gutter mt-10 max-w-4xl font-serif text-[clamp(1.3rem,2.2vw,1.8rem)] italic leading-snug text-bone">{t(s.tip)}</p>
    </section>
  );
}

/* 8. Learners: the home "Rated by learners" slider. */
export function B1Voices() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("What learners say")} className="pt-24">
      <Reviews />
      <p className="gutter mt-2 text-sm text-mist">{t(page.quotes.note!)}</p>
    </section>
  );
}

/* The site's standard FAQ. */
export function B1Faq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Course questions")} className="pt-24">
      <Faq items={page.faqs} kicker="Before you buy" title="Course Questions" intro="What new owners want to know before they spend ₹999." />
    </section>
  );
}
