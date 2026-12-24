"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useDesktopLayout } from "@/components/home/fx";
import { SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";

type Side = { head: string; text: string; bg: string; dark?: boolean; photo?: { src: string; alt: string; at: string } };

const moments: { when: string; ours: Side; yours: Side }[] = [
  {
    when: "Before",
    ours: {
      head: "We call you for 15 minutes",
      text: "The best sessions begin with a short call. We ask who is in the audience, what they already know, what they are struggling with this year, and what you want them to do differently afterwards.",
      bg: "#07070a",
      photo: { src: "/images/videos/seVMcaoQ5JA.webp", alt: photoAlt("/images/videos/seVMcaoQ5JA.webp"), at: "object-[60%_30%] brightness-150" },
    },
    yours: {
      head: "Tell us who they are, along with how many",
      text: "“200 people” does not tell us much. “200 first-year commerce students, mostly from rural Pune district, who have never thought about starting a business” changes the whole talk.",
      bg: "#f4f1ec",
      dark: true,
    },
  },
  {
    when: "On the day",
    ours: {
      head: "We need only three things",
      text: "A projector, a clicker and a microphone that works are enough for a talk. For a workshop, tables and printed worksheets matter more than a big screen.",
      bg: "#6e0d1d",
    },
    yours: {
      head: "Keep 15 minutes for questions",
      text: "For a business audience, this is often the most useful part. Protect that time even when the programme is running late.",
      bg: "#07070a",
      photo: { src: "/images/gallery/satara-02.webp", alt: photoAlt("/images/gallery/satara-02.webp"), at: "origin-[60%_100%] scale-150 object-[60%_100%]" },
    },
  },
  {
    when: "A week later",
    ours: {
      head: "We leave them something to continue with",
      text: "If you want people to keep learning, we can give them a one-page sheet, a list of videos to watch, or a place in our free WhatsApp community.",
      bg: "#07070a",
      photo: { src: "/images/sagar-lounge.webp", alt: "Sagar Babar sitting by a window above the city", at: "object-[22%_40%]" },
    },
    yours: {
      head: "Ask a few people what changed",
      text: "What did they do differently because of the session? If several of them can name something, such as starting a cash sheet or calling old customers, the talk did its job.",
      bg: "#d6d3cc",
      dark: true,
    },
  },
];

function Half({ side, label, left }: { side: Side; label: string; left?: boolean }) {
  const { t } = useLanguage();
  return (
    <article style={{ backgroundColor: side.bg }} className={`relative isolate flex h-full min-h-[21rem] flex-col justify-end overflow-hidden p-6 sm:p-9 lg:min-h-[27rem] lg:p-12 ${side.dark ? "text-[#0b0a0d]" : "text-paper"} ${left ? "max-lg:rounded-t-2xl lg:rounded-l-2xl" : "max-lg:rounded-b-2xl lg:rounded-r-2xl"} ${side.photo ? "max-lg:pt-60" : ""}`}>
      {side.photo && (
        <>
          <Image src={side.photo.src} alt={side.photo.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" quality={90} className={`-z-20 object-cover ${side.photo.at}`} />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 via-40% to-transparent to-75%" />
        </>
      )}
      <p className={`text-base font-semibold ${side.dark ? "text-crimson" : "text-paper/85"}`}>{t(label)}</p>
      <h3 className="mt-2 max-w-xl text-balance font-display text-[clamp(2.3rem,3.9vw,3.8rem)] leading-[0.9] tracking-wide">{t(side.head)}</h3>
      <p className={`mt-4 max-w-xl text-base leading-[1.7] ${side.dark ? "text-[#3d3b43]" : "text-paper/90"}`}>{t(side.text)}</p>
    </article>
  );
}

function Moment({ m }: { m: (typeof moments)[number] }) {
  const { t } = useLanguage();
  const row = useRef<HTMLLIElement>(null);
  const desktop = useDesktopLayout();
  const reduced = useReducedMotionPref();
  const moves = desktop && !reduced;
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "start 0.35"] });
  const fromLeft = useTransform(scrollYProgress, [0, 1], ["-34%", "0%"]);
  const fromRight = useTransform(scrollYProgress, [0, 1], ["34%", "0%"]);
  const pop = useTransform(scrollYProgress, [0.82, 1], [0, 1]);
  return (
    <li ref={row} className="relative grid lg:grid-cols-2">
      <p className="mb-3 font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] italic leading-tight text-crimson-2 lg:hidden">{t(m.when)}</p>
      <motion.div style={moves ? { x: fromLeft } : undefined}>
        <Half side={m.ours} label="Our side" left />
      </motion.div>
      <motion.div style={moves ? { x: fromRight } : undefined}>
        <Half side={m.yours} label="Your side" />
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-9 hidden justify-center lg:flex">
        <motion.span style={moves ? { scale: pop, opacity: pop } : undefined} className="rounded-full bg-crimson px-6 py-3 text-lg font-semibold leading-none text-white">
          {t(m.when)}
        </motion.span>
      </div>
    </li>
  );
}

/* 9. Planning together: what we do and what the host does come in from opposite edges and lock into one panel, once for each moment. */
export function SPSides() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Planning the session together")} className="overflow-clip pt-16 lg:pt-24">
      <SectionHeading kicker="From our side to yours" title="How to Plan a Good Session" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("A good session has two halves. This is what we bring, and what we ask of you in return.")}</p>} />
      <ol className="gutter grid gap-9 lg:gap-5">
        {moments.map((m) => (
          <Moment key={m.when} m={m} />
        ))}
      </ol>
    </section>
  );
}
