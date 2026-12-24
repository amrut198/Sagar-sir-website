"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDown, Clock, MapPin, Phone, Search, Star } from "lucide-react";
import { SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const searches = [
  { q: "tiffin near me", img: "/images/women/tiffin.webp", pos: "50% 45%" },
  { q: "birthday cake in Wakad", img: "/images/women/cake.webp", pos: "50% 45%" },
  { q: "blouse stitching near me", img: "/images/women/sewing.webp", pos: "50% 50%" },
  { q: "goda masala Pune", img: "/images/women/masala.webp", pos: "50% 45%" },
];

/* 1. Hero: a customer's search types itself into a large bar, and the photo behind it changes to what they are looking for. */
export function MAHero() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const [s, setS] = useState({ at: 0, n: 99 });
  const q = t(searches[s.at].q);
  const done = s.n >= q.length;

  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(() => setS(done ? { at: (s.at + 1) % searches.length, n: 1 } : { at: s.at, n: s.n + 1 }), done ? 3200 : 75);
    return () => window.clearTimeout(id);
  }, [s, done, reduced]);

  const shown = done ? s.at : (s.at + searches.length - 1) % searches.length;

  return (
    <section aria-labelledby="ma-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#07070a] text-paper">
      <div className="absolute inset-0 -z-10">
        {searches.map((x, k) => (
          <Image key={x.q} src={x.img} alt={photoAlt(x.img)} fill preload={k === 0} loading={k === 0 ? undefined : "eager"} sizes="(max-width: 1024px) 158vw, 105vw" quality={90} style={{ objectPosition: x.pos }} className={`object-cover transition duration-1000 ease-out ${k === shown ? "scale-100 opacity-100" : "scale-105 opacity-0"}`} />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/35 via-55% to-[#07070a]/45" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07070a] to-transparent" />
      </div>
      <div className="gutter flex flex-1 flex-col items-center justify-center pb-6 pt-28">
        <p className="text-center font-serif text-[clamp(1.4rem,2.2vw,2.1rem)] italic [text-shadow:0_1px_14px_#07070a]">{t("Somebody near you is searching")}</p>
        <div className="mt-4 flex h-16 w-full max-w-3xl items-center gap-4 rounded-full bg-paper pl-6 pr-2 text-[#0b0a0d] shadow-[0_30px_70px_-14px_rgba(0,0,0,0.85)] sm:h-20 sm:pl-8 sm:pr-3 lg:h-24">
          <span className="sr-only">{t("Searches such as")} {searches.map((x) => t(x.q)).join(", ")}</span>
          <span aria-hidden className="min-w-0 flex-1 truncate font-serif text-[clamp(1.6rem,3.6vw,3.2rem)] leading-none">
            {q.slice(0, s.n)}
            <span className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] animate-pulse bg-crimson" />
          </span>
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-crimson text-white sm:size-14 lg:size-[4.5rem]">
            <Search className="size-5 sm:size-6 lg:size-7" />
          </span>
        </div>
      </div>
      <div className="gutter pb-10 lg:pb-12">
        <h1 id="ma-title" className="font-display text-[clamp(4rem,12vw,11rem)] uppercase leading-[0.82] tracking-[0.02em]">{t("Marketing in Marathi")}</h1>
        <div className="mt-5 lg:flex lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-2xl text-base leading-relaxed">{t("Will they find your shop, or the one two lanes away? If yours does not show up on the map, they will call somebody else. You can change that with one hour of work and no money. This page starts with free steps like that and leaves paid ads for later.")}</p>
          <a href="#google" className="sb-slide-btn mt-6 inline-flex min-h-14 shrink-0 items-center gap-2 rounded-full px-7 text-sm font-bold text-white lg:mt-0">
            {t("Help them find me")} <ArrowDown className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

/* 2. Positioning: the same cake photographed twice. The vague line is out of focus and the clear line is sharp. */
export function MAFocus() {
  const { lang, t } = useLanguage();
  const { reduced, rise } = useRise();
  const brackets = ["left-4 top-4 border-l-4 border-t-4", "right-4 top-4 border-r-4 border-t-4", "bottom-4 left-4 border-b-4 border-l-4", "bottom-4 right-4 border-b-4 border-r-4"];
  return (
    <section aria-label={t("Be clear about who you are for")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Before any marketing" title="Who Is It For?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("When a small business speaks to everyone, nobody remembers it. Read these two lines the way a busy mother would, on her phone, at a signal.")}</p>} />
      <div className="gutter grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <motion.div {...rise(0, 40)} className="relative isolate flex min-h-80 items-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 lg:min-h-[34rem] lg:p-9">
          <Image src="/images/women/cake.webp" alt="A chocolate cake with cherries on a white plate" fill sizes="(max-width: 1024px) 60vw, 30vw" quality={75} className="-z-10 scale-110 object-cover object-[50%_60%] blur-[14px]" />
          <p className={`font-display text-[clamp(2.4rem,4vw,4rem)] leading-[0.95] tracking-wide ${lang === "mr" ? "text-[#d6d3cc] blur-[2.5px]" : "[text-shadow:0_0_9px_rgba(244,241,236,0.9)] [-webkit-text-fill-color:rgba(244,241,236,0.35)]"}`}>{t("Best cakes at the best price")}</p>
        </motion.div>
        <motion.div {...rise(0.1, 40)} className="relative isolate flex min-h-[26rem] items-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 lg:min-h-[34rem] lg:p-9">
          <motion.div className="absolute inset-0 -z-10" initial={{ filter: reduced ? "blur(0px)" : "blur(16px)" }} whileInView={{ filter: "blur(0px)" }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 1.3, delay: reduced ? 0 : 0.4 }}>
            <Image src="/images/women/cake.webp" alt="A chocolate cake with cherries, in sharp focus" fill sizes="(max-width: 1024px) 96vw, 75vw" quality={90} className="object-cover object-[50%_60%]" />
          </motion.div>
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a]/95 via-[#07070a]/40 via-45% to-transparent" />
          {brackets.map((b) => (
            <span key={b} aria-hidden className={`absolute size-10 border-paper/90 ${b}`} />
          ))}
          <p className="px-3 pb-3 font-display text-[clamp(2.3rem,4.4vw,4.4rem)] leading-[0.95] tracking-wide">{t("Eggless birthday cakes for children in Wakad, at your door by 5 pm")}</p>
        </motion.div>
      </div>
      <motion.div {...rise()} className="gutter mt-9 grid gap-8 lg:grid-cols-2 lg:gap-16">
        <p className="text-base leading-relaxed text-mist">{t("A physiotherapist can do the same. “Best physiotherapy available” says nothing. “Home visits for senior citizens in Kothrud after knee surgery, 8 am to 1 pm” makes a daughter pick up the phone for her father. A cricketer with a shoulder injury will scroll past, and that is fine.")}</p>
        <p className="font-serif text-[clamp(1.35rem,2vw,1.9rem)] italic leading-[1.6] text-bone">
          {t("I help")} {["one kind of customer", "in one area", "get one result", "with my product"].map((b) => (
            <span key={b}>
              <span className="border-b-2 border-crimson-2 text-crimson-2">{t(b)}</span>{" "}
            </span>
          ))}
          {t("because")} <span className="border-b-2 border-crimson-2 text-crimson-2">{t("my real difference")}</span>.
          <span className="mt-3 block font-sans text-base not-italic leading-relaxed text-mist">{t("If you cannot fill in the last part, work on what you sell before you work on marketing.")}</span>
        </p>
      </motion.div>
    </section>
  );
}

const parts = [
  ["The right category", "Choose “Tiffin service” and not only “Food”. Google uses it to decide who sees you."],
  ["Correct timings", "Change them before a festival or a holiday. One wrong trip and a customer is gone."],
  ["A number that somebody answers", "Call it yourself once, from another phone."],
  ["At least ten real photos", "Your shop, your work, your people. Never pictures copied from the internet."],
  ["Fresh reviews, all answered", "Reply to every one of them, and stay calm with the bad ones."],
  ["One update every week", "A new dish, an offer, a holiday notice. Most of your competitors never do it."],
];

/* 3. The Google listing: a full listing in the middle, and six numbered parts explained around it. */
export function MAListing() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const dot = (n: number, cls: string) => (
    <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full bg-crimson text-sm font-bold text-white ring-2 ring-paper ${cls}`}>{n}</span>
  );
  const side = (from: number) => (
    <ol start={from + 1} className="space-y-8 lg:space-y-14">
      {parts.slice(from, from + 3).map(([k, v], i) => (
        <motion.li key={k} {...rise(i * 0.07)} className="flex gap-4">
          {dot(from + i + 1, "size-9 text-base ring-0")}
          <div>
            <h3 className="text-lg font-semibold leading-snug text-bone">{t(k)}</h3>
            <p className="mt-1.5 text-base leading-relaxed text-mist">{t(v)}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
  return (
    <section aria-label={t("Your Google Business Profile")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Free, and it takes an hour" title="Your Listing, Part by Part" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("When someone types “tiffin service near me”, the map comes up before any website. For a local business, a complete Google Business Profile is the cheapest marketing there is. Google checks that the shop is really yours before it shows the listing, so start this week.")}</p>} />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem_minmax(0,1fr)] lg:items-center lg:gap-14">
        {side(0)}
        <motion.div {...rise(0, 50)} className="mx-auto w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] bg-paper text-[#0b0a0d] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] ring-1 ring-black/10 max-lg:order-first">
          <div className="relative grid h-56 grid-cols-3 grid-rows-2 gap-1">
            {[["thali", "col-span-2 row-span-2", "68% 50%"], ["spice-box", "", "50% 50%"], ["dinner", "", "50% 50%"]].map(([i, c, p]) => (
              <span key={i} className={`relative ${c}`}>
                <Image src={`/images/women/${i}.webp`} alt={photoAlt(`/images/women/${i}.webp`)} fill sizes="340px" quality={90} style={{ objectPosition: p }} className="object-cover" />
              </span>
            ))}
            {dot(4, "absolute left-3 top-3")}
            <span className="absolute bottom-3 right-3 rounded-full bg-[#07070a]/80 px-3 py-1 text-sm font-semibold text-paper">{t("14 photos")}</span>
          </div>
          <div className="p-6">
            <p className="text-lg font-bold">{t("Sunita’s Kitchen")}</p>
            <p className="mt-1 flex items-center gap-2 text-base">
              {dot(1, "")} {t("Tiffin service, Wakad")}
            </p>
            <p className="mt-3 flex items-center gap-2 text-base">
              {dot(5, "")} <b>4.7</b>
              <span aria-hidden className="flex text-[#9a7428]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="size-4 fill-current" />
                ))}
              </span>
              <span className="text-black/65">{t("38 reviews")}</span>
            </p>
            <ul className="mt-4 space-y-3 border-t border-black/15 pt-4 text-base">
              <li className="flex items-center gap-2">{dot(2, "")} <Clock className="size-4" aria-hidden /> {t("Open now, closes 9 pm")}</li>
              <li className="flex items-center gap-2">{dot(3, "")} <Phone className="size-4" aria-hidden /> {t("Call")}</li>
              <li className="flex items-center gap-2 text-black/70"><span className="w-7" /> <MapPin className="size-4" aria-hidden /> {t("400 m away")}</li>
            </ul>
            <div className="mt-4 flex gap-2 rounded-xl bg-black/[0.06] p-3.5 text-base leading-snug">
              {dot(6, "")} <p><b>{t("This week.")}</b> {t("Puran poli on Friday. Order by Thursday evening.")}</p>
            </div>
            <p className="mt-4 text-sm text-black/60">{t("A sample listing")}</p>
          </div>
        </motion.div>
        {side(3)}
      </div>
    </section>
  );
}

const notices = [
  { h: "Ask for a review", tag: "On delivery day", t: "Ask when the customer is happiest, just after the delivery or when the problem is solved. Send the review link on WhatsApp, so that it takes them one tap.", c: "bg-paper", s: "lg:-rotate-2" },
  { h: "Housing societies", tag: "With permission", t: "The noticeboard near the lift and the residents’ WhatsApp group. Very good for food, tuition, salons, repairs and home services.", c: "bg-[#d9b46a]", s: "lg:rotate-1 lg:translate-y-6" },
  { h: "Festivals and school events", tag: "Book early", t: "A small stall at the Ganpati mandal, the school fair or the temple programme lets people taste, touch and ask.", c: "bg-[#ff3d5a]", s: "lg:rotate-2" },
  { h: "Pamphlets", tag: "Only if you count", t: "They work in some areas. Print a separate phone number or an offer code on them, so that you know if they paid for themselves.", c: "bg-paper", s: "lg:-rotate-1 lg:translate-y-5" },
];

/* 4. The neighbourhood: a housing society noticeboard with four notices, each with tear-off strips along the bottom. */
export function MANotices() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Local marketing")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="A few kilometres around you" title="On the Society Noticeboard" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("Most small businesses serve people who live nearby. These old ways still bring customers, and they are easy to try this month.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="rounded-xl bg-[#34343c] p-3 shadow-[inset_0_2px_0_rgba(255,255,255,0.12),0_40px_80px_-34px_rgba(0,0,0,0.8)] sm:p-4">
          <ul className="grid gap-7 rounded-md bg-[#1a1305] bg-[radial-gradient(#5e4512_1px,transparent_1.6px)] [background-size:9px_9px] px-4 py-9 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-6 lg:px-10 lg:pb-16 lg:pt-12">
            {notices.map((n) => (
              <li key={n.h} className={`relative flex flex-col text-[#0b0a0d] shadow-[0_18px_30px_-10px_rgba(0,0,0,0.8)] transition duration-500 hover:rotate-0 ${n.c} ${n.s}`}>
                <span aria-hidden className="absolute left-1/2 top-3 size-4 -translate-x-1/2 rounded-full bg-crimson shadow-[0_3px_4px_rgba(0,0,0,0.45)] ring-1 ring-black/20" />
                <div className="flex-1 px-5 pb-5 pt-10">
                  <p className="text-sm font-bold">{t(n.tag)}</p>
                  <h3 className="mt-1 font-display text-[clamp(2.1rem,2.6vw,2.7rem)] leading-[0.95] tracking-wide">{t(n.h)}</h3>
                  <p className="mt-3 text-base leading-relaxed">{t(n.t)}</p>
                </div>
                <div aria-hidden className="flex border-t border-dashed border-black/50">
                  {Array.from({ length: 7 }, (_, k) => (
                    <span key={k} className={`flex h-20 flex-1 items-center justify-center border-l border-dashed border-black/50 text-[11px] font-semibold first:border-l-0 [writing-mode:vertical-rl] ${k === 2 || k === 5 ? "bg-[#1a1305] text-transparent" : ""}`}>{t("Call me")}</span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

const sends = [
  { img: "/images/women/thali.webp", pos: "68% 50%", t: "This week’s menu. Reply with your days.", at: "Sunday, 6:10 pm", w: "lg:col-span-5" },
  { img: "/images/women/spice-box.webp", pos: "50% 50%", t: "Fresh goda masala is ready. 12 packets.", at: "Tuesday, 11:00 am", w: "lg:col-span-3" },
  { img: "/images/women/slice.webp", pos: "55% 50%", t: "Diwali boxes open for booking till Friday.", at: "Before a festival", w: "lg:col-span-4" },
];

/* 5. WhatsApp: useful messages as large photo bubbles, and one good-morning forward that the customer has muted. */
export function MAWhatsApp() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const bubble: CSSProperties = { borderRadius: "1.5rem 1.5rem 0.35rem 1.5rem" };
  return (
    <section aria-label={t("WhatsApp marketing")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="WhatsApp Business, the free app" title="Would You Open This Message?" aside={<p className="max-w-lg text-base leading-relaxed text-mist">{t("One or two useful messages a week keep you in people’s minds. A forward every morning gets you muted.")}</p>} />
      <ul className="gutter grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-5">
        {sends.map((s, k) => (
          <motion.li key={s.t} {...rise(k * 0.08, 40)} className={s.w}>
            <div className="overflow-hidden bg-blaze-deep p-2 text-white" style={bubble}>
              <div className={`relative overflow-hidden rounded-[1.1rem] ${k === 0 ? "h-60 lg:h-96" : k === 1 ? "h-56 lg:h-72" : "h-56 lg:h-80"}`}>
                <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} style={{ objectPosition: s.pos }} className="object-cover" />
              </div>
              <p className="px-3 pb-2 pt-3 text-lg font-semibold leading-snug">{t(s.t)}</p>
              <p className="px-3 pb-2 text-right text-sm text-white/85">{t(s.at)}</p>
            </div>
          </motion.li>
        ))}
        <motion.li {...rise()} className="lg:col-span-12">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl bg-ink-2 px-5 py-4 text-base text-mist ring-1 ring-veil/15">
            <span className="line-through">{t("Good morning. Have a blessed day, forwarded many times.")}</span>
            <span className="font-semibold text-crimson-2">{t("Muted for one year")}</span>
          </p>
        </motion.li>
      </ul>
      <div className="gutter mt-9 grid gap-8 text-base leading-relaxed text-mist lg:grid-cols-2 lg:gap-16">
        <p>{t("Keep your personal number out of it. The Business app gives you a profile with your address and hours, a catalogue with prices, labels such as “quote sent” and “paid”, quick replies for the questions you answer ten times a day, and broadcast lists.")}</p>
        <p>{t("There is one catch. A broadcast reaches only the people who have saved your number. So ask every customer to save it, and give them a reason: “We send the weekly menu on this number.”")}</p>
      </div>
    </section>
  );
}
