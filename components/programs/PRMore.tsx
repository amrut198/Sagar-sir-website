"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { crimson, ember, gold, rose, silver } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, Tilt } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";
import { ladder, owners, prepare, prFaqs, story } from "./data";

/* 5. Five steps from free to mentorship: photo cards that pile up as you scroll, like the courses page. */
export function PRLadder() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const palettes = [ember, gold, rose, silver, crimson];
  return (
    <section aria-label={t("Five steps, from free to mentorship")} className="pt-24">
      <SectionHeading kicker="5 steps" title="Start Free. Climb Only When You Must." aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Move up when a problem appears that the last step couldn't solve. Skipping steps is fine.")}</p>} />
      <ol className="gutter space-y-4 lg:space-y-6">
        {ladder.map((l, k) => (
          <li key={l.name} className="lg:sticky" style={{ top: `calc(6.5rem + ${k * 0.9}rem)` }}>
            <motion.article {...rise(0, 40)} className="group relative isolate overflow-hidden rounded-3xl ring-1 ring-white/15 lg:h-[30rem]">
              <PosterBackdrop palette={palettes[k]} className="-z-20" />
              <div className="relative h-64 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:-z-10 lg:h-auto lg:w-[54%]">
                <Image src={l.photo} alt={photoAlt(l.photo)} fill sizes="(max-width: 1024px) 100vw, 52vw" quality={90} className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 [mask-image:linear-gradient(to_top,transparent,black_35%)] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]" style={{ objectPosition: l.position }} />
              </div>
              <div className="relative flex flex-col p-6 sm:p-9 lg:h-full lg:w-[60%] lg:p-11">
                <div aria-hidden className="hidden max-w-sm gap-1.5 lg:flex">
                  {ladder.map((x, n) => (
                    <span key={x.name} className={`h-1.5 flex-1 rounded-full ${n <= k ? "bg-crimson" : "bg-white/20"}`} />
                  ))}
                </div>
                <p className="text-lg font-bold text-paper lg:mt-7">
                  {t("Step")} {k + 1}
                  <span className="ml-3 rounded-full bg-paper px-3.5 py-1.5 text-sm text-[#0b0a0d]">{t(l.cost)}</span>
                </p>
                <h3 className="mt-4 font-display text-[clamp(3.6rem,8vw,7.4rem)] leading-[0.84] tracking-wide text-paper lg:mt-auto">{t(l.name)}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-paper/90 sm:text-lg">{t(l.text)}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
                  <Link href={l.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-[#c41024]">
                    {t(l.cta)} <ArrowRight className="size-4" aria-hidden />
                  </Link>
                  <p className="text-sm font-semibold text-paper/85">{t("Suits:")} {l.stages.map((x) => t(x)).join(", ")}</p>
                </div>
              </div>
            </motion.article>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* 6. One owner's path: big posters on the pinned sideways track from the home page's Our Courses. */
export function PRStory() {
  const { t } = useLanguage();
  const palettes = [silver, gold, ember, crimson];
  return (
    <section aria-label={t("Example: one owner's path")} className="pt-10">
      <PosterRail
        kicker="A made-up example"
        title="How Deepak Climbed"
        intro="He bought each thing only when a specific problem appeared."
        label="chapter"
        slides={story.map((c, k) => (
          <article key={c.year} className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[44vw] xl:w-[40vw]">
            <Tilt max={5} className="group rounded-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[62vh]">
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                  <PosterBackdrop palette={palettes[k]}>
                    <span aria-hidden className="absolute -right-3 top-2 font-display text-[clamp(11rem,20vw,19rem)] leading-none text-white/[0.09]">
                      {c.glyph}
                    </span>
                  </PosterBackdrop>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <p className="font-serif text-2xl italic text-paper/90">{t(c.year)}</p>
                  <h3 className="mt-2 font-display text-[clamp(2.5rem,4.6vw,4.4rem)] leading-[0.88] tracking-wide text-paper">{t(c.title)}</h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/85">{t(c.text)}</p>
                  <p className="mt-5 inline-flex rounded-full bg-paper px-4 py-2 text-sm font-bold text-[#0b0a0d]">{t(c.spent)}</p>
                </div>
              </div>
            </Tilt>
          </article>
        ))}
        outro={
          <a href="#self-check" className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/25 p-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[62vh] lg:w-[24vw]">
            <span className="grid size-16 place-items-center rounded-full border border-veil/25 text-bone transition group-hover:border-crimson-2 group-hover:text-crimson-2">
              <ArrowUpRight className="size-6" aria-hidden />
            </span>
            <span className="font-display text-4xl leading-none tracking-wide text-bone">{t("Which chapter are you in?")}</span>
            <span className="text-sm text-mist">{t("Find the sentence that fits.")}</span>
          </a>
        }
      />
    </section>
  );
}

/* 7. Why other owners help: the home page's Trusted Excellence rail. */
export function PROwners() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const palettes = [crimson, gold, rose, ember];
  return (
    <section aria-label={t("Why learning with other owners helps")} className="pt-24">
      <SectionHeading kicker="Not alone" title="Other Owners Will Tell You the Truth" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Your staff won't say the idea is bad, and your family won't discuss GST at dinner.")}</p>} />
      <ul className="gutter grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {owners.map((o, k) => (
          <motion.li key={o.title} {...rise(k * 0.08, 40)} className="group">
            <div className="relative aspect-[16/11] overflow-hidden rounded-xl ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-1.5 group-hover:ring-crimson-2/60 lg:aspect-[4/5]">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <PosterBackdrop palette={palettes[k]}>
                  <span aria-hidden className="absolute -right-1 -top-5 font-display text-[11rem] leading-none text-white/[0.08]">
                    {o.glyph}
                  </span>
                </PosterBackdrop>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-[2.1rem] leading-[0.94] tracking-wide text-paper">{t(o.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/80">{t(o.text)}</p>
              </div>
            </div>
            <div className="mt-2.5 h-[3px] overflow-hidden rounded bg-veil/15">
              <motion.div className="h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0.04 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 + k * 0.12, ease: EASE }} />
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* 8. What to bring: a top-6 rail like the home page's How I Help. */
export function PRPrepare() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const { reduced } = useRise();
  const palettes = [crimson, gold, ember, rose, silver, crimson];
  return (
    <section aria-label={t("What to prepare before joining")} className="pt-24">
      <SectionHeading kicker="Top 6 · bring these" title="Pack These Before Day One" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Come with your numbers and the session goes to solving problems instead of finding figures.")}</p>} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter mb-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto">
          {prepare.map((c, i) => (
            <motion.div
              key={c.title}
              className="group relative flex h-[320px] shrink-0 snap-start items-end sm:h-[400px]"
              initial={{ opacity: 0, x: reduced ? 0 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}
            >
              <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(13rem, 29vw, 22rem)" }}>
                {i + 1}
              </span>
              <div className="relative z-10 h-[85%] w-[210px] overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[250px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={palettes[i]} />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <h3 className="font-display text-[1.9rem] leading-[0.92] tracking-wide text-paper sm:text-[2.2rem]">{t(c.title)}</h3>
                  <p className="mt-2 text-sm leading-snug text-haze">{t(c.text)}</p>
                </div>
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
export function PRFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Program questions")} className="pt-24">
      <Faq items={prFaqs} kicker="Before you join" title="Program Questions" intro="Cost, timing and how to choose, without the sales talk." />
    </section>
  );
}
