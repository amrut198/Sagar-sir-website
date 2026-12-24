"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useDesktopLayout } from "@/components/home/fx";
import Faq from "@/components/home/sections/Faq";
import { useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import Link from "@/components/shared/SiteLink";
import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { SOCIAL_PROFILES } from "@/lib/site-config";
import { founders, stages, viFaqs, weeks, type Video } from "./data";
import { posterOf } from "./posters";
import { useCinema } from "./VICinema";
import { Face } from "./VIGallery";

const cut = (id: string) => `/images/video-cutouts/${id}.webp`;
const RED = { bg: "#e5132b", dark: false };
const PAPER = { bg: "#f4f1ec", dark: true };
const COAL = { bg: "#34343c", dark: false };
const WINE = { bg: "#6e0d1d", dark: false };
const STONE = { bg: "#d6d3cc", dark: true };
const ink = (dark: boolean) => (dark ? "text-[#0b0a0d]" : "text-paper");

function Head({ over, title, children, center = false }: { over: string; title: string; children?: ReactNode; center?: boolean }) {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <motion.div {...rise()} className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2>
        <span className="block text-base font-semibold text-crimson-2">{t(over)}</span>{" "}
        <span className="mt-1.5 block text-balance font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.88] tracking-wide text-bone">{t(title)}</span>
      </h2>
      {children && <p className="mt-4 text-base leading-relaxed text-mist">{children}</p>}
    </motion.div>
  );
}

function PlayPill({ v, dark, label }: { v: Video; dark: boolean; label?: string }) {
  const { t } = useLanguage();
  const open = useCinema();
  return (
    <button
      type="button"
      onClick={(e) => open({ video: v, from: e.currentTarget.getBoundingClientRect() })}
      className={`flex min-h-11 items-center gap-2.5 rounded-2xl px-4 py-2 text-left text-sm font-semibold leading-snug transition-colors ${dark ? "bg-[#0b0a0d] text-paper hover:bg-[#34343c]" : "bg-paper text-[#0b0a0d] hover:bg-white"}`}
    >
      <Play className="size-3.5 shrink-0 fill-current" aria-hidden />
      <span>
        {label && <span className="sr-only">{t(label)} </span>}
        {t(v.title)} <span className="whitespace-nowrap font-normal opacity-75">{v.len}</span>
      </span>
    </button>
  );
}

const stageLook = [
  { ...PAPER, id: "MCaxFRY7624" },
  { ...RED, id: "YbREiVQ-8_0" },
  { ...COAL, id: "9WjnfdR8Kb0" },
  { ...STONE, id: "H4pFpFZRD9I" },
];

/* 2. Four wide posters, two by two, one for each size of business. He stands at the right of each and the two videos are on the poster. */
export function VIStages() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What to watch first")} className="gutter pt-16 lg:pt-28">
      <Head over="Your sales in a year" title="What to Watch First">
        {t("Find your size. Each poster has two videos, in the order that helps most. If you are between two sizes, start with the smaller one and move up when it feels easy.")}
      </Head>
      <div className="mt-7 grid gap-3 lg:mt-10 lg:grid-cols-2 lg:gap-4">
        {stages.map((s, k) => {
          const look = stageLook[k];
          return (
            <motion.article key={s.name} {...rise((k % 2) * 0.08, 50)} style={{ backgroundColor: look.bg }} className={`group relative isolate flex flex-col overflow-hidden rounded-2xl p-5 pb-[17rem] sm:min-h-[29rem] sm:p-8 ${ink(look.dark)}`}>
              <div aria-hidden className="absolute bottom-0 right-0 -z-10 h-[17rem] w-full origin-bottom transition-transform duration-700 group-hover:scale-[1.04] sm:right-[-3.5rem] sm:h-[21rem] sm:w-[23rem]">
                <Image src={cut(look.id)} alt="" fill sizes="(max-width: 640px) 100vw, 400px" quality={90} className="object-contain object-bottom" />
              </div>
              <h3 className="font-display text-[clamp(2.4rem,4.2vw,4rem)] leading-[0.88] tracking-wide">{t(s.name)}</h3>
              <p className="mt-3 text-base leading-relaxed sm:max-w-[56%]">{t(s.tip)}</p>
              <div className="mt-5 flex flex-col items-start gap-2 sm:mt-auto sm:max-w-[56%] sm:pt-5">
                {s.videos.map((v, n) => (
                  <PlayPill key={v.id} v={v} dark={look.dark} label={n ? "Then" : "First"} />
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

const roles = [
  { who: "At the counter", id: "6-FNRXdyupA", why: "So that they stop waiting for customers to ask." },
  { who: "On deliveries", id: "YbREiVQ-8_0", why: "They see why a customer goes to the next shop." },
  { who: "Handling your posts", id: "1Cf5zZPERnQ", why: "To bring people in without chasing them." },
  { who: "Keeping the cash book", id: "2hAYzz3UcIk", why: "Two minutes that explain why the drawer is empty." },
];
const hand = [
  { rotate: -9, y: 34 },
  { rotate: -3, y: 6 },
  { rotate: 3, y: 6 },
  { rotate: 9, y: 34 },
];
const team = [
  { head: "Choose", ...PAPER, text: "Send one video that suits the person’s work. If you send five together, nobody will watch them." },
  { head: "Watch the first one together", ...WINE, text: "Then ask what they would do differently in your shop, and let them talk before you do." },
  { head: "Talk the next morning", ...STONE, text: "They can watch the rest on their own. Take up one point at the next team meeting." },
  { head: "Write the rule", ...COAL, text: "Put down whatever you agree as one simple rule. Otherwise it stays something they once watched." },
];

/* 4. For the team: four posters from the wall, held like a hand of cards, one for each kind of work. The one you point at stands up straight. */
export function VITeam() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const desktop = useDesktopLayout();
  const open = useCinema();
  return (
    <section aria-label={t("Videos for your team")} className="overflow-clip pt-20 lg:pt-32">
      <div className="gutter">
        <Head center over="For your team" title="Who Should Watch Which?">
          {t("Training a new person usually means explaining the same things again and again. A short Marathi video can do the first part for you.")}
        </Head>
      </div>
      <motion.ul {...rise(0, 60)} className="rail mt-9 flex snap-x gap-3 overflow-x-auto px-(--gutter) [--tw:15.5rem] lg:mt-12 lg:justify-center lg:gap-0 lg:overflow-visible lg:pb-10 lg:[--tw:min(20rem,22vw)]">
        {roles.map((r, k) => {
          const p = posterOf(r.id)!;
          return (
            <motion.li
              key={r.id}
              initial={false}
              animate={desktop ? hand[k] : { rotate: 0, y: 0 }}
              whileHover={desktop && !reduced ? { rotate: 0, y: -18, zIndex: 10 } : undefined}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-(--tw) shrink-0 snap-center lg:-mx-3"
            >
              <button
                type="button"
                onClick={(e) => open({ video: p.video, from: e.currentTarget.getBoundingClientRect() })}
                aria-label={`${t("Play video:")} ${t(p.video.title)} (${p.video.len})`}
                style={{ backgroundColor: p.bg }}
                className="group relative block aspect-[1/1.32] w-full overflow-hidden rounded-2xl text-left ring-1 ring-black/20"
              >
                <Face p={p} />
              </button>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-bone lg:px-4 lg:text-center">{t(r.who)}</h3>
              <p className="mt-1 text-base leading-snug text-mist lg:px-6 lg:text-center">{t(r.why)}</p>
            </motion.li>
          );
        })}
      </motion.ul>
      <div className="gutter mt-10 lg:mt-14">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {team.map((x, k) => (
            <motion.li key={x.head} {...rise(k * 0.06, 40)} style={{ backgroundColor: x.bg }} className={`rounded-2xl p-6 lg:min-h-[17rem] lg:p-7 ${ink(x.dark)}`}>
              <h3 className="text-balance font-display text-[clamp(1.9rem,2.5vw,2.4rem)] leading-[0.92] tracking-wide">{t(x.head)}</h3>
              <p className="mt-3 text-base leading-relaxed">{t(x.text)}</p>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise()} className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-mist lg:mt-10 lg:text-center">
          <strong className="text-bone">{t("An example.")}</strong> {t("A tiffin service in Thane has three delivery staff. On a slow afternoon each of them watches one video on customer service. At the briefing next morning they agree on two rules: call the customer if a delivery will be more than fifteen minutes late, and bring back the empty containers on the same trip. The video took ten minutes, and the two rules are still in use.")}
        </motion.p>
      </div>
    </section>
  );
}

const weekLook = [
  { ...PAPER, id: "2hAYzz3UcIk" },
  { ...RED, id: "YbREiVQ-8_0" },
  { ...STONE, id: "1Cf5zZPERnQ" },
  { ...COAL, id: "rj4yQAEhs3s" },
];
const pile = [
  { rotate: 0, y: 0, scale: 1 },
  { rotate: 2.5, y: -14, scale: 0.97 },
  { rotate: -2.5, y: -26, scale: 0.94 },
  { rotate: 4, y: -36, scale: 0.91 },
];

/* 3. Four weeks as a pile of large posters. Throw the top one aside, like dragging the wall above, and the next week is under it. */
export function VIWeeks() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<{ k: number; dir: number } | null>(null);
  const next = (dir: number) => {
    if (leaving) return;
    if (reduced) setTop((t) => (t + 1) % weeks.length);
    else setLeaving({ k: top, dir });
  };
  const back = () => !leaving && setTop((t) => (t + weeks.length - 1) % weeks.length);
  const arrow = "grid size-12 place-items-center rounded-full border border-veil/30 text-bone transition-colors hover:border-bone";
  return (
    <section aria-label={t("Your next four weeks")} className="overflow-clip pt-20 lg:pt-32">
      <div className="gutter flex flex-wrap items-end justify-between gap-5">
        <Head over="About an hour a week" title="Your Next Four Weeks">
          {t("One video and one task a week. The example is a made-up stationery shop near a college in Kolhapur, whose owner follows the same plan.")}
        </Head>
        <div className="flex items-center gap-2">
          <button type="button" onClick={back} aria-label={t("Previous week")} className={arrow}>
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => next(-1)} aria-label={t("Next week")} className={arrow}>
            <ArrowRight className="size-5" aria-hidden />
          </button>
          <p aria-live="polite" className="sr-only">
            {t(`Week ${top + 1}`)} / 4
          </p>
        </div>
      </div>
      <motion.div {...rise(0, 60)} className="gutter mt-16 lg:mt-20">
        <ol className="mx-auto grid max-w-[76rem]">
          {weeks.map((w, k) => {
            const look = weekLook[k];
            const depth = (k - top + weeks.length) % weeks.length;
            const gone = leaving?.k === k;
            return (
              <motion.li
                key={w.topic}
                inert={depth !== 0}
                drag={depth === 0 && !gone ? "x" : false}
                dragSnapToOrigin
                dragElastic={0.9}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_: unknown, i: PanInfo) => {
                  if (Math.abs(i.offset.x) > 110 || Math.abs(i.velocity.x) > 600) next(Math.sign(i.offset.x) || -1);
                }}
                initial={false}
                animate={gone ? { x: leaving.dir * window.innerWidth, rotate: leaving.dir * 14, y: 30, scale: 1 } : { x: 0, ...pile[depth] }}
                transition={gone ? { duration: 0.42, ease: [0.4, 0, 0.8, 0.6] } : { type: "spring", stiffness: 210, damping: 26 }}
                onAnimationComplete={() => {
                  if (!gone) return;
                  setTop((t) => (t + 1) % weeks.length);
                  setLeaving(null);
                }}
                style={{ backgroundColor: look.bg, zIndex: 10 - depth }}
                className={`relative isolate col-start-1 row-start-1 flex flex-col overflow-hidden rounded-2xl p-6 pb-[16rem] ring-1 ring-black/15 sm:p-10 sm:pb-[18rem] lg:min-h-[33rem] lg:p-12 ${depth === 0 ? "cursor-grab active:cursor-grabbing" : ""} ${ink(look.dark)}`}
              >
                <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[16rem] sm:h-[18rem] lg:left-auto lg:h-[27rem] lg:w-[28rem] xl:h-[30rem] xl:w-[34rem]">
                  <Image src={cut(look.id)} alt="" fill sizes="(max-width: 1024px) 100vw, 540px" quality={90} draggable={false} className="object-contain object-bottom" />
                </div>
                <h3 className="font-display text-[clamp(2.8rem,4.6vw,4.6rem)] leading-[0.86] tracking-wide">
                  <span className="opacity-80">{t(`Week ${k + 1}`)}</span> <span className="block">{t(w.topic)}</span>
                </h3>
                <div className="lg:max-w-[50%] xl:max-w-[54%]">
                  <p className="mt-5 text-lg font-semibold leading-snug">{t(w.act)}</p>
                  <p className="mt-4 text-base leading-relaxed">
                    <strong className="font-semibold">{t("In the shop.")}</strong> {t(w.shop)}
                  </p>
                  <div className="mt-6 flex">
                    <PlayPill v={w.video} dark={look.dark} />
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </motion.div>
    </section>
  );
}

const habits = [
  { word: "Picture it", ...COAL, id: "jfGkZgHQ03Y", text: "Before you press play, think of your own shop and the problem you had this week. A video on credit makes more sense when you can see the three customers who still owe you." },
  { word: "Pause it", ...RED, id: "Q44vdcHhuQg", text: "Stop the moment something fits you. Most people wait for the end and then try to recall what struck them. By then the next video is playing." },
  { word: "Write it", ...PAPER, id: "rj4yQAEhs3s", text: "One line about your own business is enough, such as “We give 30 days’ credit to everyone, even new customers.”" },
  { word: "Try it", ...WINE, id: "9t-yYsGzFUE", text: "Make one change within a week. Ask new customers for an advance, or raise the price of one item, and note what happens." },
  { word: "Talk about it", ...STONE, id: "JvMFaenaJ6Q", text: "Watch with your partner or the person who handles sales. Ask each other, “Is this true for us?” Then watch it again in six months." },
];

/* 5. After a video: five tall posters in a wave. As the page scrolls, neighbours slide past each other like the columns of the wall. */
export function VIHabits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const reduced = useReducedMotionPref();
  const desktop = useDesktopLayout();
  const row = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "end start"] });
  const rising = useTransform(scrollYProgress, [0, 1], [130, -30]);
  const sinking = useTransform(scrollYProgress, [0, 1], [-40, 30]);
  const moves = desktop && !reduced;
  return (
    <section aria-label={t("How to use a video")} className="overflow-clip pt-20 lg:pt-32">
      <div className="gutter">
        <Head center over="The next ten minutes" title="Now Use What You Watched">
          {t("Most videos are forgotten by evening. Five small habits make one stay with you.")}
        </Head>
      </div>
      <ul ref={row} className="rail mt-8 flex snap-x gap-3 overflow-x-auto px-(--gutter) lg:mt-20 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:pb-14">
        {habits.map((h, k) => (
          <motion.li key={h.word} style={moves ? { y: k % 2 ? rising : sinking } : undefined} className="flex w-[17.5rem] shrink-0 snap-center lg:w-auto">
            <motion.article {...rise(k * 0.06, 50)} style={{ backgroundColor: h.bg }} className={`group flex w-full flex-col overflow-hidden rounded-2xl ${ink(h.dark)}`}>
              <h3 className="px-5 pt-5 font-display text-[clamp(2.2rem,2.9vw,2.9rem)] leading-[0.9] tracking-wide">{t(h.word)}</h3>
              <p className="px-5 pt-3 text-base leading-relaxed">{t(h.text)}</p>
              <div className="relative mt-auto h-60 origin-bottom transition-transform duration-700 group-hover:scale-[1.06] lg:h-[17rem]">
                <Image src={cut(h.id)} alt={photoAlt(cut(h.id))} fill sizes="(max-width: 1024px) 280px, 20vw" quality={90} className="object-cover object-top pt-4" />
              </div>
            </motion.article>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const faces = ["D07tsoRSsX4", "HAWqseDSg8A", "qG7ntVek8ko", "myxqk0iUkFc", "GsJCCjTZhZg", "ab2rj_SV4BY", "MNBSxvriNJg"].map((id) => founders.find((f) => f.video.id === id)!);
const tile = "group relative isolate flex flex-col overflow-hidden rounded-2xl p-6 sm:p-8";
const big = "text-balance font-display text-[clamp(2.2rem,3.6vw,3.5rem)] leading-[0.9] tracking-wide";

function Go({ children }: { children: ReactNode }) {
  return (
    <span className="mt-4 inline-flex items-center gap-2 text-base font-semibold underline decoration-2 underline-offset-4">
      {children} <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </span>
  );
}

/* 6. Where to go next: the podcast tile has guests moving past, the course and the mentorship are photo posters, and two flat tiles finish the wall. */
export function VINext() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Podcast, courses and mentorship")} className="gutter pt-20 lg:pt-32">
      <Head over="When you want more" title="Go Deeper" />
      <div className="mt-7 grid gap-3 lg:mt-10 lg:grid-cols-12 lg:gap-4">
        <motion.div {...rise(0, 50)} className="lg:col-span-7">
          <Link href="/podcast" className={`${tile} h-full min-h-[31rem] bg-[#6e0d1d] text-paper`}>
            <span className={big}>{t("An hour with a founder")}</span>
            <span className="mt-3 block max-w-lg text-base leading-relaxed">{t("Long stories in Marathi from people who have built something of their own. Good for a drive, or an evening after the shutters are down.")}</span>
            <Go>{t("Open the podcast")}</Go>
            <span aria-hidden className="absolute inset-x-0 bottom-0 block overflow-hidden pb-6">
              <span className="flex w-max animate-marquee gap-3 pr-3 motion-reduce:animate-none">
                {[...faces, ...faces].map((f, k) => (
                  <span key={k} className="relative block h-52 w-40 overflow-hidden rounded-xl sm:h-60 sm:w-44">
                    <Image src={`/images/podcast-guests/${f.video.id}.webp`} alt="" fill sizes="176px" className={`object-cover object-[50%_10%] ${f.video.id === "HAWqseDSg8A" ? "origin-[100%_12%] scale-[1.24]" : ""}`} />
                  </span>
                ))}
              </span>
            </span>
          </Link>
        </motion.div>
        <motion.div {...rise(0.08, 50)} className="lg:col-span-5">
          <Link href="/courses/business-1.0" className={`${tile} h-full min-h-[31rem] justify-end bg-[#0e0e13] text-paper`}>
            <Image src="/images/course-business-1.webp" alt={photoAlt("/images/course-business-1.webp")} fill sizes="(max-width: 1024px) 100vw, 42vw" quality={90} className="-z-10 object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-[1.04]" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 via-30% to-transparent to-70%" />
            <span className={big}>{t("The whole method, in order")}</span>
            <span className="mt-3 block text-base leading-relaxed">{t("Business 1.0 is about three hours, with worksheets. Choose it when the same problem keeps coming back after you have watched the videos.")}</span>
            <Go>{t("See Business 1.0")}</Go>
          </Link>
        </motion.div>
        <motion.div {...rise(0, 50)} className="lg:col-span-5">
          <Link href="/mentorship" className={`${tile} h-full min-h-[26rem] justify-end bg-[#0e0e13] text-paper`}>
            <Image src="/images/course-s1.webp" alt={photoAlt("/images/course-s1.webp")} fill sizes="(max-width: 1024px) 100vw, 42vw" quality={90} className="-z-10 object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.04]" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 via-35% to-transparent to-75%" />
            <span className={big}>{t("Six months with a mentor")}</span>
            <span className="mt-3 block text-base leading-relaxed">{t("For a larger business where the trouble is with people and systems. A mentor looks at your own numbers, which no video can do.")}</span>
            <Go>{t("See the mentorship")}</Go>
          </Link>
        </motion.div>
        <motion.div {...rise(0.06, 50)} className="sm:max-lg:grid lg:col-span-4">
          <a href="mailto:contact@sagarbabar.com?subject=Video%20topic" className={`${tile} h-full min-h-[24rem] bg-paper text-[#0b0a0d]`}>
            <span className={big}>{t("Ask him to cover your problem")}</span>
            <span className="mt-3 block text-base leading-relaxed">{t("Write two or three lines to contact@sagarbabar.com. Say what business you run and which city you are in, so the example can be close to yours.")}</span>
            <Go>{t("Write to us")}</Go>
            <span aria-hidden className="relative mt-auto block h-44 w-full">
              <Image src={cut("K-fVraCjXEY")} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" quality={90} className="!-bottom-8 !top-auto object-cover object-top" />
            </span>
          </a>
        </motion.div>
        <motion.div {...rise(0.12, 50)} className="lg:col-span-3">
          <a href={SOCIAL_PROFILES.instagram} target="_blank" rel="noopener noreferrer" className={`${tile} h-full min-h-[18rem] justify-between bg-crimson text-white`}>
            <span className={big}>{t("Under a minute")}</span>
            <span>
              <span className="block text-base leading-relaxed">{t("Quick reminders about money, mistakes and mindset, as reels on Instagram. If one interests you, look for the same topic on this page, where it is explained properly.")}</span>
              <Go>{t("Follow the reels")}</Go>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* The site's standard FAQ. */
export function VIFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions about the videos")} className="pt-16 lg:pt-24">
      <Faq items={viFaqs} kicker="Before you press play" title="Questions About the Videos" intro="What is free, what the course adds, and how to ask for a topic." />
    </section>
  );
}
