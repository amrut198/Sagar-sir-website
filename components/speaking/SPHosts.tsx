"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import { useLanguage } from "@/app/i18n";
import { useTopic } from "./SPTop";

const hosts = [
  {
    name: "Colleges",
    head: "Give them something to do next",
    text: ["A single talk rarely changes how students think about their careers. It works better when they have something to do afterwards: write a one-page business idea, interview the owner of a shop near the college, or test an idea for 30 days.", "Tell us which year the students are in. First-year and final-year students need very different sessions. If you would like several sessions across a term, a structured programme will suit you better than separate talks."],
    talk: "From Zero to ₹2 Crore",
    format: "Talk with Q&A, 60 to 90 minutes",
    ask: "Invite him to your college",
    src: "/images/gallery/reci-07.webp",
    alt: "Students and teachers listening in a full hall at NMIET",
    at: "object-[50%_70%]",
  },
  {
    name: "Trade associations",
    head: "Choose the evening, after business hours",
    text: ["Your members are busy and practical. An evening session on a clear topic, such as cash flow or pricing, usually brings more owners than a morning seminar on growth.", "If you ask them in advance, many will bring their own numbers. That changes the whole session, because they can work on their own business while Sagar speaks."],
    talk: "Building Businesses That Last",
    format: "Workshop, half or full day",
    ask: "Invite him to your association",
    src: "/images/gallery/mea-01.webp",
    alt: "Sagar Babar with a group of visitors at his MEA Expo stand",
    at: "object-[50%_40%]",
  },
  {
    name: "Banks and NBFCs",
    head: "Talk about cash before loans",
    text: ["Owners who come to a bank’s event are often worried about loans and repayments. A talk on cash flow and working capital helps them, and it helps your loan book too.", "The talk stays free of product pitches. People can tell when they are being sold something, and they stop listening. Your team can meet them over tea afterwards."],
    talk: "Why Profitable Businesses Run Out of Cash",
    format: "Talk with Q&A, 60 to 90 minutes",
    ask: "Invite him to your bank’s event",
    src: "/images/gallery/conclave-02.webp",
    alt: "Rows of founders filling the hall at the Global Entrepreneurs Conclave in Dubai",
    at: "object-[50%_60%]",
  },
  {
    name: "Companies",
    head: "Send us your team’s real objections",
    text: ["For sales teams, the selling talk can be changed to suit your product and your customers. Send us a few real objections your team hears, and Sagar will use them.", "For employees and alumni groups, “From Job to Business” works well. It is for people who think about starting something and want a plan before they resign."],
    talk: "Sell Anything to Anyone",
    format: "Talk with Q&A, 60 to 90 minutes",
    ask: "Invite him to your company",
    src: "/images/sagar-office-team.webp",
    alt: "Sagar Babar at the office with his team",
    at: "object-[30%_25%] lg:!left-[15%] lg:[mask-image:linear-gradient(to_right,transparent,black_16%)]",
  },
  {
    name: "Forums and conferences",
    head: "Try a fireside chat",
    text: ["If you already have investors and startup founders on the list, the small-business view is usually the one that is missing. Sagar can speak about what owners outside the startup world deal with every month.", "When the schedule is tight and there are many speakers, a fireside chat with a good moderator often goes down better than a fourth keynote in a row."],
    talk: "AI for Small Business Owners",
    format: "Fireside chat, 30 to 60 minutes",
    ask: "Invite him to your forum",
    src: "/images/gallery/conclave-01.webp",
    alt: "Two speakers in white armchairs on stage at the Global Entrepreneurs Conclave in Dubai",
    at: "object-[50%_45%] lg:!left-[20%] lg:[mask-image:linear-gradient(to_right,transparent,black_18%)]",
  },
];

/* 8. Who is inviting him: a real audience fills the band. Pressing another host opens that photo as a circle from the spot that was pressed, and a bright card holds the advice. */
export function SPHosts() {
  const { t } = useLanguage();
  const { rise, reduced } = useRise();
  const { setTopic } = useTopic();
  const band = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState({ i: 0, under: 0, x: 50, y: 50, n: 0 });

  const pick = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    if (i === now.i || !band.current) return;
    const r = band.current.getBoundingClientRect();
    const b = e.currentTarget.getBoundingClientRect();
    // A key press has no pointer position, so the circle opens from the middle of the name.
    const px = e.detail ? e.clientX : b.left + b.width / 2;
    const py = e.detail ? e.clientY : b.top + b.height / 2;
    const y = Math.min(100, ((py - r.top) / r.height) * 100);
    setNow({ i, under: now.i, x: ((px - r.left) / r.width) * 100, y, n: now.n + 1 });
  };

  const photo = (i: number) => <Image src={hosts[i].src} alt={hosts[i].alt} fill sizes="100vw" quality={90} className={`object-cover ${hosts[i].at}`} />;

  return (
    <section aria-label={t("Advice for each kind of host")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Who is inviting him?" title="What Works for Your Audience" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Choose your kind of event. The photo, the advice and the talk we would start with all change with it.")}</p>} />
      <motion.div {...rise(0, 40)} className="relative isolate bg-[#07070a] text-paper lg:min-h-[48rem]">
        <div ref={band} className="relative h-[21rem] overflow-hidden sm:h-[28rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <div aria-hidden className="absolute inset-0">{photo(now.under)}</div>
          <motion.div
            key={now.n}
            className="absolute inset-0 bg-[#07070a]"
            initial={now.n && !reduced ? { clipPath: `circle(0% at ${now.x}% ${now.y}%)` } : false}
            animate={{ clipPath: `circle(150% at ${now.x}% ${now.y}%)` }}
            transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
          >
            {photo(now.i)}
          </motion.div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-45% lg:bg-gradient-to-r lg:from-black/85 lg:from-5% lg:via-black/45 lg:via-45% lg:to-transparent lg:to-80%" />
        </div>
        <div className="gutter relative grid gap-6 max-lg:-mt-10 lg:min-h-[48rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,31rem)] lg:items-center lg:gap-14 lg:py-12">
          <div role="group" aria-label={t("Who is inviting him?")} className="flex flex-col items-start lg:gap-1">
            {hosts.map((h, i) => (
              <button
                key={h.name}
                type="button"
                aria-pressed={i === now.i}
                onClick={(e) => pick(i, e)}
                className={`min-h-12 py-1 text-left font-display text-[clamp(2rem,4.6vw,4.4rem)] leading-[0.95] tracking-wide transition-[color,padding] duration-500 lg:py-2 ${i === now.i ? "text-paper underline decoration-[#ff3d5a] decoration-4 underline-offset-[0.14em] lg:pl-6" : "text-paper/65 hover:text-paper"}`}
              >
                {t(h.name)}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="grid rounded-2xl bg-paper text-[#0b0a0d]">
            {hosts.map((h, i) => (
              <div key={h.name} className={`col-start-1 row-start-1 flex flex-col p-6 transition-opacity duration-500 sm:p-8 ${i === now.i ? "opacity-100 delay-300" : "invisible opacity-0"}`}>
                <h3 className="text-balance font-display text-[clamp(2.1rem,3vw,2.9rem)] leading-[0.92] tracking-wide">{t(h.head)}</h3>
                {h.text.map((para) => (
                  <p key={para} className="mt-3.5 text-base leading-[1.65] text-[#57555e]">
                    {t(para)}
                  </p>
                ))}
                <dl className="mt-auto pt-5 text-base leading-snug">
                  <div className="flex gap-4 border-t border-black/15 py-3">
                    <dt className="w-24 shrink-0 text-[#57555e]">{t("Start with")}</dt>
                    <dd className="font-semibold">{t(h.talk)}</dd>
                  </div>
                  <div className="flex gap-4 border-t border-black/15 py-3">
                    <dt className="w-24 shrink-0 text-[#57555e]">{t("Best as")}</dt>
                    <dd className="font-semibold">{t(h.format)}</dd>
                  </div>
                </dl>
                <a href="#booking" onClick={() => setTopic(h.talk)} className="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-crimson px-6 text-base font-bold text-white transition hover:bg-blaze-deep">
                  {t(h.ask)} <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
