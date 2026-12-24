"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { Mail, Play } from "lucide-react";
import { DragRail } from "@/components/home/sections/Rail";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { thumb } from "@/components/videos/Player";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { byId, poFaqs, situations, team, wanted } from "./data";
import { useEpisode } from "./POTop";

/* 4. Situations: what is on the listener's mind, and the one conversation that fits. */
export function POSituations() {
  const { t } = useLanguage();
  const { play } = useEpisode();
  return (
    <section aria-label={t("Which episode to start with")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Where to start" title="What Is on Your Mind?" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Choose your situation. Each one comes with a question to think about while you listen.")}</p>} />
      <DragRail label="Situations" slideClassName="w-[82vw] sm:w-[24rem] lg:w-[27rem]">
        {situations.map((s) => {
          const x = byId(s.id)!;
          return (
            <article key={s.id} className="flex h-full flex-col overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-veil/10">
              <div className="relative aspect-video">
                <Image src={thumb(s.id)} alt={photoAlt(thumb(s.id))} fill sizes="(max-width: 640px) 82vw, 27rem" quality={90} draggable={false} className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-[clamp(1.9rem,2.5vw,2.5rem)] leading-[0.95] tracking-wide text-bone">{t(s.when)}</h3>
                <p className="mt-3 flex-1 font-serif text-xl italic leading-snug text-mist">{t(s.think)}</p>
                <button type="button" onClick={() => play(s.id)} className="mt-5 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-crimson px-5 text-base font-bold text-white transition hover:bg-blaze-deep">
                  <Play className="size-4 fill-current" aria-hidden /> {t(x.name)}
                </button>
              </div>
            </article>
          );
        })}
      </DragRail>
    </section>
  );
}

/* 5. For a team meeting: one photo and four short steps. */
export function POTeam() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Listen with your team")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="In your next meeting" title="Play It for Your Team" />
      <div className="gutter grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-14">
        <motion.figure {...rise(0, 40)} className="relative aspect-[4/3] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 lg:aspect-[5/4]">
          <Image src="/images/gallery/podcast-01.webp" alt="Sagar Babar with podcast guests Vikram Gaikwad and Ankush Asbe" fill sizes="(max-width: 1024px) 101vw, 80vw" quality={90} className="object-cover object-[42%_50%]" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-5 pt-16 text-base font-semibold">{t("After a recording, with Vikram Gaikwad and Ankush Asbe")}</figcaption>
        </motion.figure>
        <ol>
          {team.map((x, k) => (
            <motion.li key={x.head} {...rise(k * 0.07)} className="flex gap-5 border-t border-veil/15 py-5 first:border-t-0 lg:py-6">
              <span aria-hidden className="w-9 shrink-0 font-display text-5xl leading-[0.85] text-crimson-2">{k + 1}</span>
              <div>
                <h3 className="font-display text-[clamp(1.8rem,2.6vw,2.6rem)] leading-none tracking-wide text-bone">{t(x.head)}</h3>
                <p className="mt-2 text-base leading-relaxed text-mist lg:text-lg">{t(x.text)}</p>
              </div>
            </motion.li>
          ))}
          <li className="list-none border-t border-veil/15 pt-5 text-base leading-[1.75] text-mist">
            <strong className="text-bone">{t("An example.")}</strong> {t("A small garment unit in Ichalkaranji plays twenty minutes of the episode on scaling at its monthly meeting. Each person writes down one point. The discussion that follows is about the unit’s own problems, and it becomes easier to bring up things like delegation, because the guest has already said them aloud.")}
          </li>
        </ol>
      </div>
    </section>
  );
}

/* 6. Suggest a guest: three past guests stand for the people the show is looking for. */
export function POGuest() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Podcast guest suggestion")}&body=${encodeURIComponent(["Their name:", "What they built:", "City or village:", "Why their story matters:", "How we can reach them:"].map((x) => `${t(x)}\n`).join(""))}`;
  return (
    <section aria-label={t("Suggest a guest")} className="pt-16 lg:pt-24">
      <SectionHeading
        kicker="They need not be famous"
        title="Who Should We Talk to Next?"
        aside={
          <a href={mail} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
            <Mail className="size-4" aria-hidden /> {t("Suggest a guest")}
          </a>
        }
      />
      <ul className="gutter grid gap-3 sm:grid-cols-3 lg:gap-4">
        {wanted.map((w, k) => (
          <motion.li key={w.id} {...rise(k * 0.08, 40)} className="relative h-[27rem] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 sm:h-[22rem] lg:h-[32rem]">
            <Image src={`/images/podcast-guests/${w.id}.webp`} alt={photoAlt(`/images/podcast-guests/${w.id}.webp`)} fill sizes="(max-width: 640px) 100vw, 33vw" quality={90} className="object-cover object-[50%_6%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/60 via-25% to-transparent to-50%" />
            <p className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
              <span className="block text-balance font-display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-[0.95] tracking-wide">{t(w.text)}</span>
              <span className="mt-2 block text-base text-paper/85">{t("Like {name}").replace("{name}", t(byId(w.id)!.name))}</span>
            </p>
          </motion.li>
        ))}
      </ul>
      <p className="gutter mt-5 max-w-2xl text-base leading-relaxed text-mist">{t("Do you know someone from Maharashtra who has built a business and will talk about it openly? Send us their name, what they built and why their story matters. We are happy to hear about people who have never been interviewed before.")}</p>
    </section>
  );
}

/* The site's standard FAQ. */
export function POFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about the podcast")} className="pt-16 lg:pt-24">
      <Faq items={poFaqs} kicker="Before you listen" title="Questions About the Podcast" intro="Where to listen, how to use an episode, and how to come on the show." />
    </section>
  );
}
