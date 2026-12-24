"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Check, FileText, Landmark, LayoutTemplate, Megaphone, MessageCircle, Mic, RotateCw, ShieldAlert, Smartphone, Tag, Target, TrendingUp, Video, Wallet, type LucideIcon } from "lucide-react";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { hero, noise, posts, why } from "./data";
import { JoinButton, JoinForm, WhatsAppIcon } from "./Join";

export function useRise() {
  const reduced = useReducedMotionPref();
  return {
    reduced,
    rise: (delay = 0, y = 28) => ({
      initial: { opacity: 0, y: reduced ? 0 : y },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-8% 0px" },
      transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: EASE },
    }),
  };
}

export function useCycle(length: number, ms: number) {
  const reduced = useReducedMotionPref();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [length, ms, reduced]);
  return i;
}

function Bubble({ tag, text }: { tag: string; text: string }) {
  const { t } = useLanguage();
  return (
    <span className="block rounded-2xl rounded-tl-sm bg-[#0f0b0d]/90 p-4 text-left ring-1 ring-white/15">
      <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff8496]">
        <WhatsAppIcon className="size-3.5" /> {t(tag)}
      </span>
      <span className="mt-1.5 block text-sm leading-snug text-paper">{t(text)}</span>
    </span>
  );
}

/* 1. Hero: the photo fills the left of the screen, an example post drops in beside it, and the join form sits on the right. */
export function GHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const current = useCycle(hero.bubbles.length, 4200);
  const fade = (d: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: reduced ? 0 : d, ease: EASE } });

  return (
    <section aria-labelledby="growth-title" className="relative isolate overflow-hidden pb-10 lg:min-h-[100svh]">
      <div className="relative mt-16 aspect-[5/4] w-full sm:aspect-[16/9] lg:mt-0 lg:absolute lg:bottom-1 lg:left-0 lg:top-0 lg:aspect-auto lg:w-[74%]">
        <div className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute inset-0" initial={{ scale: reduced ? 1 : 1.1 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 8, ease: [0.16, 1, 0.3, 1] }}>
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar with his team in the office" fill priority sizes="(max-width: 1024px) 100vw, 74vw" quality={90} className="object-cover object-[28%_20%] lg:object-[22%_30%]" />
        </motion.div>
        </div>
        <div aria-hidden className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink to-transparent lg:h-32 lg:from-black/60 lg:light:from-black/30" />
        <div aria-hidden className="absolute inset-x-0 -bottom-1 h-1/3 bg-gradient-to-t from-ink from-2% to-transparent lg:h-[72%] lg:via-ink/80" />
        <div aria-hidden className="absolute -bottom-1 -right-1 top-0 hidden w-1/2 bg-gradient-to-l from-ink from-5% to-transparent lg:block" />
      </div>

      <div className="gutter relative grid grid-cols-1 gap-8 lg:min-h-[calc(100svh-2.5rem)] lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-end lg:gap-12 lg:pt-28 xl:grid-cols-[minmax(0,1fr)_27rem]">
        <div className="-mt-6 lg:mt-0">
          <div aria-hidden className="relative mb-8 ml-auto hidden h-28 w-64 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                className="absolute inset-x-0 bottom-0 origin-bottom-left"
                initial={{ opacity: 0, y: reduced ? 0 : 24, scale: reduced ? 1 : 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: reduced ? 0 : -16 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <Bubble {...hero.bubbles[current]} />
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.p {...fade(0.15)} className="font-serif text-xl italic text-crimson-2 sm:text-2xl">
            {t(hero.kicker)}
          </motion.p>
          <h1 id="growth-title" className="mt-2">
            <motion.span {...fade(0.25)} className="hero-line block font-display text-[clamp(3.6rem,8.2vw,8rem)] uppercase leading-[0.84] tracking-wide text-bone">
              {t("The Growth Community")}
            </motion.span>{" "}
            <motion.span {...fade(0.4)} className="mt-3 block text-lg font-semibold text-bone sm:text-xl">
              {t("A free Marathi business WhatsApp group")}
            </motion.span>
          </h1>
          <motion.p {...fade(0.5)} className="mt-3 max-w-xl text-base leading-relaxed text-bone/80">
            {t(hero.sub)}
          </motion.p>
        </div>
        <motion.div {...fade(0.35)}>
          <JoinForm />
        </motion.div>
      </div>
    </section>
  );
}

/* 2. What you get: one large poster tile with a live example, then the rest of the promise around it. */
export function Tile({ palette, icon: Icon, title, text, className = "", delay = 0, children }: { palette: Palette; icon: LucideIcon; title: string; text: string; className?: string; delay?: number; children?: ReactNode }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <motion.li {...rise(delay)} className={`group relative flex min-h-56 flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 ${className}`}>
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
        <PosterBackdrop palette={palette}>
          <Icon aria-hidden className="absolute -right-6 -top-6 size-44 text-white/[0.07]" strokeWidth={1.25} />
        </PosterBackdrop>
      </div>
      <span className="relative grid size-12 place-items-center rounded-xl text-white" style={{ background: `${palette.accent}33`, boxShadow: `inset 0 0 0 1px ${palette.accent}66` }}>
        <Icon className="size-5" aria-hidden />
      </span>
      {children}
      <div className="relative mt-auto pt-8">
        <h3 className="font-display text-[2rem] leading-[0.95] tracking-wide text-paper">{t(title)}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-haze">{t(text)}</p>
      </div>
    </motion.li>
  );
}

export function GGet() {
  const { t } = useLanguage();
  const current = useCycle(hero.bubbles.length, 3400);
  const reduced = useReducedMotionPref();
  return (
    <section aria-label={t("What you get")} className="pt-20">
      <SectionHeading kicker="What gets shared" title="What You Get" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("A handful of messages a week, in simple Marathi, written so that you can read one between two customers.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <Tile palette={crimson} icon={Target} title="Business strategies" text="One idea at a time on sales, cash flow, pricing or hiring. Written for owners who have five minutes between customers." className="min-h-[26rem] sm:col-span-2 lg:col-span-6 lg:row-span-2">
          <div aria-hidden className="relative mt-6 h-40">
            {[1, 0].map((back) => (
              <AnimatePresence key={back} initial={false}>
                <motion.div
                  key={`${back}-${current}`}
                  className="absolute inset-x-0 max-w-sm"
                  style={{ left: back * 28 }}
                  initial={{ opacity: 0, y: reduced ? 0 : 50 }}
                  animate={{ opacity: back ? 0.45 : 1, y: back ? 0 : 46 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  {back ? <span className="block h-20 rounded-2xl bg-[#0f0b0d] ring-1 ring-white/20" /> : <Bubble {...hero.bubbles[current]} />}
                </motion.div>
              </AnimatePresence>
            ))}
          </div>
        </Tile>
        <Tile palette={rose} icon={Megaphone} title="Sales & marketing tips" text="Small things you can try the same day." className="lg:col-span-3" delay={0.08} />
        <Tile palette={gold} icon={TrendingUp} title="Ideas & case studies" text="How other owners grew, and what you can borrow." className="lg:col-span-3" delay={0.14} />
        <Tile palette={ember} icon={Landmark} title="Government scheme updates" text="What is worth knowing about, and where to check it officially before you act." className="sm:col-span-2 lg:col-span-6" delay={0.2} />
        <Tile palette={silver} icon={LayoutTemplate} title="Free resources first" text="Templates, calculators and guides as they go live." className="lg:col-span-4" delay={0.05} />
        <Tile palette={gold} icon={FileText} title="Early batch news" text="Hear first when a mentorship batch, workshop or live session is planned." className="lg:col-span-4" delay={0.1} />
        <Tile palette={crimson} icon={Mic} title="Podcast and videos" text="New Conversations That Matter episodes and YouTube videos as they release." className="sm:col-span-2 lg:col-span-4" delay={0.15} />
      </ul>
    </section>
  );
}

/* 3. The problem: four messages every owner has seen. Each card turns over to what the community does instead. */
const noisePalettes = [silver, gold, ember, rose];
const noiseIcons = [Video, Smartphone, ShieldAlert, MessageCircle];

function NoiseCard({ i }: { i: number }) {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [flipped, setFlipped] = useState(false);
  const n = noise[i];
  const Icon = noiseIcons[i];
  const toggle = () => setFlipped((f) => !f);
  return (
    <motion.li
      className="relative h-[360px] [perspective:1400px]"
      initial={{ opacity: 0, y: reduced ? 0 : 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay: reduced ? 0 : i * 0.12, ease: EASE }}
      onPointerEnter={(e) => fine && e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => fine && e.pointerType === "mouse" && setFlipped(false)}
    >
      <motion.button
        type="button"
        aria-pressed={flipped}
        aria-label={`${t(n.tag)}: ${t(n.front)} ${t("In the community instead:")} ${t(n.back)}`}
        onClick={toggle}
        className="relative block h-full w-full cursor-pointer rounded-2xl text-left outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-crimson-2"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.8, ease: EASE }}
      >
        <span className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-white/10 [backface-visibility:hidden]">
          <PosterBackdrop palette={noisePalettes[i]}>
            <Icon aria-hidden className="absolute -right-6 -top-6 size-44 text-white/[0.07]" strokeWidth={1.25} />
          </PosterBackdrop>
          <span className="relative text-xs font-bold uppercase tracking-[0.2em] text-paper/75">{t(n.tag)}</span>
          <span className="relative mt-auto block font-display text-[2.3rem] leading-[0.95] tracking-wide text-paper">{t(n.front)}</span>
          <span className="relative mt-5 flex items-center gap-2 text-xs font-semibold text-haze">
            <RotateCw className="size-3.5" aria-hidden /> {t(fine ? "Hover to turn it over" : "Tap to turn it over")}
          </span>
        </span>
        <span className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-6 ring-1 ring-[#ff3d5a]/50 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <PosterBackdrop palette={crimson} />
          <span className="relative grid size-12 place-items-center rounded-xl bg-crimson text-white">
            <Check className="size-6" strokeWidth={2.5} aria-hidden />
          </span>
          <span className="relative mt-auto block font-display text-[2.3rem] leading-[0.95] tracking-wide text-paper">{t(n.get)}</span>
          <span className="relative mt-3 block text-base leading-relaxed text-paper/85">{t(n.back)}</span>
        </span>
      </motion.button>
    </motion.li>
  );
}

export function GNoise() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Good advice is scattered, bad advice is everywhere")} className="pt-24">
      <SectionHeading
        kicker="The problem"
        title="Good Advice Is Scattered. Bad Advice Is Everywhere."
        aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Your phone is already full of business content. Here are four messages you may recognise, and what you get here instead.")}</p>}
      />
      <ul className="gutter grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {noise.map((n, i) => (
          <NoiseCard key={n.tag} i={i} />
        ))}
      </ul>
    </section>
  );
}

/* 4. Example posts: a top-3 rail like the home page's How I Help. */
export function GPosts() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const palettes = [crimson, gold, rose];
  const icons = [MessageCircle, Wallet, Tag];
  return (
    <section aria-label={t("Examples of the kind of post you will see")} className="pt-24">
      <SectionHeading kicker="Top 3 · example posts" title="Short Enough to Read at the Counter" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Specific enough to try the same day. These examples were written for this page.")}</p>} />
      <ol className="rail gutter mb-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto lg:justify-between">
        {posts.map((p, i) => {
          const Icon = icons[i];
          return (
          <motion.li
            key={p.tag}
            className="group relative flex h-[440px] shrink-0 snap-start items-end sm:h-[480px]"
            initial={{ opacity: 0, x: reduced ? 0 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px -5% 0px 0px" }}
            transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.08, ease: EASE }}
          >
            <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(12rem, 22vw, 20rem)" }}>
              {i + 1}
            </span>
            <div className="relative z-10 flex h-[90%] w-[260px] flex-col overflow-hidden rounded-xl p-5 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 lg:w-[250px] xl:w-[290px]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={palettes[i]}>
                  <Icon aria-hidden className="absolute -right-6 -top-4 size-44 text-white/[0.07]" strokeWidth={1.25} />
                </PosterBackdrop>
              </div>
              <span className="relative text-xs font-bold uppercase tracking-[0.2em] text-paper/75">{t(p.tag)}</span>
              <h3 className="relative mt-auto font-display text-[2.2rem] leading-[0.95] tracking-wide text-paper">{t(p.title)}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-paper/85">{t(p.text)}</p>
              <p className="relative mt-4 border-t border-white/15 pt-4 font-serif text-lg italic leading-snug text-paper">{t(p.line)}</p>
            </div>
          </motion.li>
          );
        })}
      </ol>
      <div className="gutter">
        <JoinButton label="Get posts like these" />
      </div>
    </section>
  );
}

/* 5. Why it exists: Sagar's photo with the line owners recognise, and three facts beneath. */
export function GWhy() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  return (
    <section aria-label={t("Why the community exists")} className="pt-24">
      <SectionHeading kicker="Why it exists" title={why.title} />
      <div className="gutter grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <motion.div
          className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 sm:aspect-[16/11] lg:aspect-auto lg:min-h-[32rem]"
          initial={{ clipPath: reduced ? "inset(0% 0% 0% 0% round 16px)" : "inset(0% 0% 100% 0% round 16px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Image src="/images/sagar-about.webp" alt="Sagar Babar smiling with his arms folded, in a light blue blazer" fill sizes="(max-width: 1024px) 100vw, 40vw" quality={90} className="object-cover object-[50%_20%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-6">
            <span className="block font-display text-4xl leading-none tracking-wide text-paper">{t("Sagar Babar")}</span>
            <span className="mt-1 block text-sm text-haze">{t("Runs the Growth Community")}</span>
          </p>
        </motion.div>
        <div className="flex flex-col justify-center">
          <motion.p {...rise()} className="font-serif text-[clamp(1.6rem,2.9vw,2.6rem)] italic leading-[1.2] text-bone">
            {t(why.quote)}
          </motion.p>
          <motion.p {...rise(0.1)} className="mt-6 max-w-2xl text-base leading-relaxed text-mist">
            {t(why.text)}
          </motion.p>
          <ul className="mt-10 grid grid-cols-3 gap-4 border-t border-veil/15 pt-6">
            {why.facts.map((f, i) => (
              <motion.li key={f.small} {...rise(0.15 + i * 0.08)}>
                <span className="block font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-none tracking-wide text-crimson-2">{t(f.big)}</span>
                <span className="mt-2 block text-sm leading-snug text-mist">{t(f.small)}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
