"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useRef } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight, Check, Star } from "lucide-react";
import { crimson, gold, reviews, silver } from "@/components/home/sections/data";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { RailButtons } from "@/components/home/sections/Rail";
import { EASE, SectionHeading, Tilt } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";
import { keepStaff, mistakes, puneFacts, puneFaqs, search } from "./data";
import { punePalettes } from "./PUTop";

/* 4. Google first: two shops side by side, the way a customer sees them, and what to fix. */
export function PUSearch() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const shops = [
    { ...search.weak, stars: 3, palette: silver, dim: true },
    { ...search.strong, stars: 5, palette: crimson, dim: false },
  ];
  return (
    <section aria-label={t("Pune customers check Google first")} className="pt-24">
      <SectionHeading kicker="Before they visit" title="Which Shop Would You Walk Into?" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("Many Pune customers search before they step out. The better shop can still lose. An example:")}</p>} />
      <div className="gutter grid grid-cols-1 gap-3 lg:grid-cols-2">
        {shops.map((s, k) => (
          <motion.div key={s.name} {...rise(k * 0.15, 50)} className="group relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 sm:p-9">
            <PosterBackdrop palette={s.palette} />
            <p className="absolute left-6 top-6 text-lg font-bold text-paper sm:left-9 sm:top-9">{t(s.name)}</p>
            <div className="relative">
              <div className="flex gap-1.5" role="img" aria-label={t("{n} of 5 stars").replace("{n}", String(s.stars))}>
                {Array.from({ length: 5 }, (_, n) => (
                  <motion.span key={n} initial={{ opacity: 0, scale: reduced ? 1 : 0.3 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: reduced ? 0 : 0.4 + n * 0.1 + k * 0.2, ease: EASE }}>
                    <Star className={`size-8 sm:size-10 ${n < s.stars ? (s.dim ? "fill-paper/60 text-paper/60" : "fill-[#ffc14d] text-[#ffc14d]") : "text-white/25"}`} aria-hidden />
                  </motion.span>
                ))}
              </div>
              <p className={`mt-3 font-display text-[clamp(7rem,13vw,12rem)] leading-[0.8] tracking-wide ${s.dim ? "text-paper/55" : "text-paper"}`}>{s.reviews}</p>
              <p className="mt-3 text-xl font-bold text-paper">{t("reviews.")} {t(s.last)}</p>
              <p className="mt-1 text-base text-paper/80">{t(s.note)}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <ol className="gutter mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
        {search.fixes.map((f, k) => (
          <motion.li key={f} {...rise(k * 0.08)} className="flex gap-4 rounded-2xl bg-ink-2 p-5 ring-1 ring-veil/12">
            <span className="font-display text-4xl leading-none text-crimson-2">{k + 1}</span>
            <span className="text-base font-semibold leading-snug text-bone">{t(f)}</span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* 5. Keeping staff: a top-5 rail like the home page's How I Help. */
export function PUStaff() {
  const { t } = useLanguage();
  const rail = useRef<HTMLDivElement>(null);
  const { reduced } = useRise();
  return (
    <section aria-label={t("Keeping staff in Pune")} className="pt-24">
      <SectionHeading kicker="Top 5 · costs almost nothing" title="Keep Staff the Malls Want" aside={<p className="max-w-3xl text-base leading-relaxed text-mist">{t("You can't always match a big brand's salary. You can do these.")}</p>} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter mb-6 flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2 overflow-x-auto">
          {keepStaff.map((c, i) => (
            <motion.div
              key={c.title}
              className="group relative flex h-[340px] shrink-0 snap-start items-end sm:h-[410px]"
              initial={{ opacity: 0, x: reduced ? 0 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px -5% 0px 0px" }}
              transition={{ duration: 0.7, delay: reduced ? 0 : i * 0.06, ease: EASE }}
            >
              <span aria-hidden className="text-outline -mr-6 select-none font-display leading-[0.78] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-8" style={{ fontSize: "clamp(13rem, 29vw, 22rem)" }}>
                {i + 1}
              </span>
              <div className="relative z-10 flex h-[86%] w-[220px] flex-col justify-end overflow-hidden rounded-xl p-5 ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[260px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={punePalettes[i]} />
                </div>
                <h3 className="relative font-display text-[2.1rem] leading-[0.92] tracking-wide text-paper sm:text-[2.5rem]">{t(c.title)}</h3>
                <p className="relative mt-2.5 text-base leading-snug text-paper/85">{t(c.text)}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </section>
  );
}

/* 6. Costly habits: posters on the pinned sideways track from the home page's Our Courses. */
export function PUMistakes() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Common mistakes among Pune businesses")} className="pt-10">
      <PosterRail
        kicker="5 costly habits"
        title="Where Pune Shops Lose Money"
        intro="If two of these sound familiar, start with the one that costs you most each month."
        label="habit"
        slides={mistakes.map((m, i) => (
          <article key={m.title} className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[42vw] xl:w-[38vw]">
            <Tilt max={5} className="group rounded-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 group-hover:ring-white/25 sm:aspect-[16/12] lg:aspect-auto lg:h-[62vh]">
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                  <PosterBackdrop palette={punePalettes[i]}>
                    <span aria-hidden className="absolute -right-3 top-0 font-display text-[clamp(12rem,22vw,21rem)] leading-none text-white/[0.09]">
                      {m.glyph}
                    </span>
                  </PosterBackdrop>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <h3 className="font-display text-[clamp(2.6rem,4.6vw,4.5rem)] leading-[0.88] tracking-wide text-paper">{t(m.title)}</h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/85 sm:text-lg">{t(m.text)}</p>
                </div>
              </div>
            </Tilt>
          </article>
        ))}
        outro={
          <Link href="/mentorship" className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/25 p-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[62vh] lg:w-[24vw]">
            <span className="grid size-16 place-items-center rounded-full border border-veil/25 text-bone transition group-hover:border-crimson-2 group-hover:text-crimson-2">
              <ArrowRight className="size-6" aria-hidden />
            </span>
            <span className="font-display text-4xl leading-none tracking-wide text-bone">{t("Two of these yours?")}</span>
            <span className="text-sm text-mist">{t("See how mentorship works.")}</span>
          </Link>
        }
      />
    </section>
  );
}

/* 7. Pune proof: Sagar's own Pune, and two Pune learners in their own words. */
export function PUProof() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const locals = reviews.filter((r) => r.name === "Rishikesh Mane" || r.name === "Vanita Kanade");
  return (
    <section aria-label={t("Sagar's Pune and Pune learners")} className="pt-24">
      <SectionHeading kicker="From this city" title="A Coach Who Knows Pune" />
      <div className="gutter grid grid-cols-1 gap-3 lg:grid-cols-12">
        <motion.figure
          className="relative min-h-[34rem] overflow-hidden rounded-3xl ring-1 ring-white/10 lg:col-span-6"
          initial={{ clipPath: reduced ? "inset(0% 0% 0% 0% round 24px)" : "inset(100% 0% 0% 0% round 24px)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar in his office" fill sizes="(max-width: 1024px) 100vw, 50vw" quality={90} className="object-cover object-[25%_30%]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-45% to-transparent to-75%" />
          <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <ul className="divide-y divide-white/20">
              {puneFacts.map((f) => (
                <li key={f.big} className="py-3 last:pb-0">
                  <span className="block font-display text-[2.3rem] leading-none tracking-wide text-paper sm:text-[2.8rem]">{t(f.big)}</span>
                  <span className="mt-1 block text-base text-paper/85">{t(f.small)}</span>
                </li>
              ))}
            </ul>
          </figcaption>
        </motion.figure>
        <div className="grid gap-3 lg:col-span-6">
          {locals.map((r, k) => (
            <motion.figure key={r.name} {...rise(0.1 + k * 0.12, 40)} className="glass flex flex-col rounded-3xl p-6 sm:p-8">
              <span aria-hidden className="font-serif text-6xl italic leading-[0.6] text-crimson-2/60">
                &ldquo;
              </span>
              <blockquote className="mt-3 text-lg leading-relaxed text-bone">{t(r.quote)}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-5">
  {r.avatar && <Image src={r.avatar} alt={photoAlt(r.avatar)} width={48} height={48} className="size-12 rounded-full object-cover ring-2 ring-crimson-2/40" />}
                <span>
                  <span className="block font-semibold text-bone">{t(r.name)}</span>
                  <span className="block text-sm text-mist">{t(r.business)}, {t("Pune")}. {t("Course learner")}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 8. Three ways to begin: mentorship as the wide photo tile, courses and the free community beside it. */
export function PUWays() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const small = [
    { title: "Courses in Marathi", price: "From ₹499", text: "Learn the basics at night, after closing the shop.", href: "/courses", cta: "Browse courses", palette: gold },
    { title: "Growth Community", price: "Free", text: "Useful business posts on WhatsApp.", href: "/growth", cta: "Join free", palette: silver },
  ];
  return (
    <section aria-label={t("Three ways to begin")} className="pt-24">
      <SectionHeading kicker="Three ways to begin" title="Start Where Your Business Is" />
      <div className="gutter grid grid-cols-1 gap-3 lg:grid-cols-12">
        <motion.div {...rise()} className="lg:col-span-8 lg:row-span-2">
          <Link href="/mentorship" className="group relative flex h-full min-h-[36rem] flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 sm:p-9 lg:min-h-[32rem]">
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in his office with his team at work behind him" fill sizes="(max-width: 1024px) 100vw, 66vw" quality={90} className="object-cover object-[32%_20%] transition-transform duration-[1.4s] group-hover:scale-105 lg:object-[40%_25%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black from-5% via-black/65 via-45% to-transparent to-75%" />
            <span className="relative font-serif text-xl italic text-[#ff9aa8]">{t("You have turnover and a team")}</span>
            <span className="relative mt-1 font-display text-[clamp(3.4rem,6.6vw,6.4rem)] leading-[0.86] tracking-wide text-paper">{t("6-Month Mentorship")}</span>
            <span className="relative mt-4 flex flex-wrap gap-2">
              {["6 sessions", "One-on-one with Sagar", "A review call every week"].map((x) => (
                <span key={x} className="inline-flex items-center gap-2 rounded-full bg-black/55 px-4 py-2 text-sm font-bold text-paper ring-1 ring-white/20">
                  <Check className="size-4 text-[#ff6b80]" strokeWidth={3} aria-hidden /> {t(x)}
                </span>
              ))}
            </span>
            <span className="relative mt-6 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-crimson px-6 text-sm font-bold text-white">
              {t("See the mentorship")} <ArrowRight className="size-4" aria-hidden />
            </span>
          </Link>
        </motion.div>
        {small.map((s, k) => (
          <motion.div key={s.title} {...rise(0.1 + k * 0.1)} className="lg:col-span-4">
            <Link href={s.href} className="group relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 sm:p-7">
              <PosterBackdrop palette={s.palette} />
              <span className="absolute left-6 top-6 rounded-full bg-paper px-3.5 py-1.5 text-sm font-bold text-[#0b0a0d]">{t(s.price)}</span>
              <span className="relative font-display text-[2.7rem] leading-[0.9] tracking-wide text-paper">{t(s.title)}</span>
              <span className="relative mt-2 text-base text-paper/85">{t(s.text)}</span>
              <span className="relative mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper underline decoration-white/40 underline-offset-4">
                {t(s.cta)} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function PUFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions from Pune owners")} className="pt-24">
      <Faq items={puneFaqs} kicker="From Pune owners" title="Pune Coaching Questions" intro="Language, areas and whether you need to be in the city." />
    </section>
  );
}
