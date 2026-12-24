"use client";

import { useLanguage } from "@/app/i18n";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE, SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { photoAlt } from "@/lib/photo-alt";
import { abFaqs, changes, expect, ways } from "./data";

/* 6. How he teaches: one tiffin fills the left of the screen; on the right the same woman describes her work before and after each step. */
export function ABMethod() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  return (
    <section aria-label={t("How I teach")} className="pt-20 lg:pt-32">
      <div className="bg-[#07070a] text-paper lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <div className="relative h-72 sm:h-[26rem] lg:sticky lg:top-0 lg:h-[100svh]">
            <Image src="/images/women/tiffin.webp" alt="A steel tiffin plate with roti, vegetables and chutney" fill sizes="(max-width: 1024px) 110vw, 100vw" quality={90} className="object-cover object-[28%_50%]" />
          </div>
        </div>
        <div className="gutter py-10 lg:py-20 lg:pl-16">
          <motion.div {...rise()}>
            <h2 className="text-balance font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide">{t("Twenty-Five Tiffins in Nashik")}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/85">{t("This is how I teach, with one example. Think of a woman who cooks for 25 regular customers. She is made up, and the changes come in this order.")}</p>
          </motion.div>
          <ol className="mt-7 lg:mt-10">
            {changes.map((c) => (
              <li key={c.name} className="border-t border-white/25 py-7 lg:py-8">
                <p className="text-lg font-semibold text-[#d9b46a]">{t(c.name)}</p>
                <p className="mt-2 font-serif text-[clamp(1.3rem,1.8vw,1.6rem)] italic leading-snug text-haze">{t(c.before)}</p>
                <motion.p
                  initial={{ clipPath: reduced ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
                  whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                  viewport={{ once: true, margin: "200% 0px -12% 0px" }}
                  transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
                  className="mt-1 text-balance font-display text-[clamp(2.2rem,3.8vw,3.7rem)] leading-[0.95] tracking-wide"
                >
                  {t(c.after)}
                </motion.p>
                <p className="mt-3 max-w-2xl text-base leading-[1.7] text-paper/85">{t(c.text)}</p>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl border-t border-white/25 pt-6 text-base leading-[1.7]">{t("I teach in this order for a reason. It is hard to keep a routine for a business you do not take seriously yet, and even a good routine cannot save a price that is too low. All my courses follow the same three steps. In the mentorship we work through them on your own numbers.")}</p>
        </div>
      </div>
    </section>
  );
}

/* 7. What to expect: his word, on one crimson page, signed with his own signature. */
export function ABExpect() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const group = (title: string, items: { head: string; text: string }[]) => (
    <div>
      <h3 className="text-lg font-semibold text-white">{t(title)}</h3>
      <ul className="mt-3">
        {items.map((e) => (
          <li key={e.head} className="border-t border-white/35 py-5">
            <p className="font-display text-[clamp(1.9rem,2.7vw,2.6rem)] leading-[0.95] tracking-wide">{t(e.head)}</p>
            <p className="mt-2 text-base leading-relaxed text-white/90 [overflow-wrap:anywhere]">{t(e.text)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section aria-labelledby="ab-word-title" className="gutter pt-16 lg:pt-28">
      <motion.div {...rise(0, 50)} className="rounded-2xl bg-[#6e0d1d] p-6 text-paper sm:p-10 lg:p-16">
        <h2 id="ab-word-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide">
          {t("You Have My Word")}
        </h2>
        <div className="mt-8 grid gap-9 lg:mt-12 lg:grid-cols-2 lg:gap-16">
          {group("When you learn with me, I will", expect.yes)}
          {group("And I will not", expect.no)}
        </div>
        <motion.div
          initial={{ clipPath: reduced ? "inset(-10% 0% -10% 0%)" : "inset(-10% 100% -10% 0%)" }}
          whileInView={{ clipPath: "inset(-10% 0% -10% 0%)" }}
          viewport={{ once: true, margin: "200% 0px -12% 0px" }}
          transition={{ duration: 2, delay: 0.2, ease: [0.4, 0, 0.3, 1] }}
          className="mt-8 w-64 lg:ml-auto lg:mt-4 lg:w-[26rem]"
        >
          <Image src="/logo-white.png" alt="Signature of Sagar Babar" width={868} height={324} sizes="(max-width: 1024px) 256px, 416px" className="h-auto w-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

const tones = ["bg-[#d6d3cc] text-[#0b0a0d]", "bg-[#34343c] text-paper", "bg-[#f4f1ec] text-[#0b0a0d]"];

/* 8. Three ways to learn: full-width rows with no gaps. The photo at the end of a row pushes in when you reach for it. */
export function ABWays() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Learn with me")} className="pt-16 lg:pt-28">
      <SectionHeading kicker="Three ways" title="Learn With Me" />
      <ul>
        {ways.map((w, k) => (
          <motion.li key={w.name} {...rise(0, 40)}>
            <Link href={w.href} className={`group flex flex-col-reverse lg:h-[19rem] lg:flex-row ${tones[k]}`}>
              <span className="gutter flex flex-1 flex-col justify-center gap-3 py-7 lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-10">
                <span className="font-display text-[clamp(2.6rem,4.6vw,4.6rem)] leading-[0.88] tracking-wide">{t(w.name)}</span>
                <span className="block text-base leading-relaxed">
                  {t(w.line)}
                  <span className="mt-3 flex items-center gap-2 text-lg font-semibold underline decoration-crimson decoration-[3px] underline-offset-4">
                    {t(w.cta)} <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-2" aria-hidden />
                  </span>
                </span>
              </span>
              <span className="relative block h-56 shrink-0 overflow-hidden transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-80 lg:h-full lg:w-[24%] lg:group-hover:w-[36%] lg:group-focus-visible:w-[36%]">
                <Image src={w.img} alt={photoAlt(w.img)} fill sizes="(max-width: 1024px) 100vw, 36vw" quality={90} style={{ objectPosition: w.pos }} className="object-cover" />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/* The site's standard FAQ. */
export function ABFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Fair questions")} className="pt-16 lg:pt-24">
      <Faq items={abFaqs} kicker="Ask me anything" title="Fair Questions" intro="What owners ask me before they decide to learn with me." />
    </section>
  );
}
