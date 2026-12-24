"use client";

import { useLanguage } from "@/app/i18n";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

/* 12. Two members you may not expect: two photo strips run from opposite edges, each with its paragraph in the space left over. */
export function GTwo() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const people = [
    { img: "/images/women/masala.webp", alt: "Spices and dal laid out on a dark table", head: "You work from home", text: ["Many businesses in Maharashtra run from a kitchen, a sewing machine in the front room or a tuition class in the hall. They have customers, cash and growth problems like any shop.", "Read the posts on pricing and follow-ups first. Most home businesses charge too little and feel shy about asking for payment. When you try a new price or a new message, note down what your customers said."] },
    { img: "/images/msme/dark-desk.webp", alt: "A desk with a monitor late in the evening", head: "You study, or you have a job", text: ["You do not need a running business to join. Many people want to go back to their home town one day and start something there. Reading what owners deal with every week is a cheap way to prepare.", "Try one habit. When a post talks about a problem, ask how your own planned business would handle it. After two or three months you will have a notebook full of questions, and you will know which ones to answer before you put any money in."] },
  ];
  return (
    <section aria-label={t("Home businesses, students and job holders")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="You are welcome too" title="No Shop? You Still Belong Here" />
      <div className="grid gap-10 lg:gap-6">
        {people.map((p, k) => (
          <motion.article key={p.head} {...rise(0, 30)} className={`grid gap-6 lg:items-center lg:gap-14 ${k ? "lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]"}`}>
            <div className={`relative h-60 overflow-hidden sm:h-80 lg:h-[24rem] ${k ? "lg:order-2 lg:rounded-l-full" : "lg:rounded-r-full"}`}>
              <Image src={p.img} alt={p.alt} fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover" />
            </div>
            <div className={k ? "gutter lg:pr-0" : "gutter lg:pl-0"}>
              <h3 className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-[0.95] tracking-wide text-bone">{t(p.head)}</h3>
              {p.text.map((line) => (
                <p key={line} className="mt-3 text-base leading-[1.75] text-mist">{t(line)}</p>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const traps = [
  ["Websites that look official", "CMEGP, PMEGP and Mudra are applied for through official portals or a bank. If a site asks for a fee to process your application, close it and check the address again."],
  ["Loans from unknown numbers", "A real bank does not ask for “processing charges” on WhatsApp before it has approved your loan."],
  ["Fixed monthly income", "No honest business can promise you a fixed income from a small investment. When somebody does, ask who is paying for it."],
  ["OTP, UPI PIN or card number", "We will never ask you for these, and neither will any genuine admin. If someone uses Sagar’s name and photo to ask, do not reply."],
];

/* 13. Staying safe: a calculator on a dark table fills the band, four warnings stand along its empty side. */
export function GSafe() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Staying safe in WhatsApp groups")} className="pt-16 lg:pt-24">
      <div className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-60 sm:h-80 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[42%]">
          <Image src="/images/msme/figures.webp" alt="A calculator on a dark table" fill sizes="(max-width: 1024px) 96vw, 80vw" quality={90} className="object-cover object-[12%_45%] lg:[mask-image:linear-gradient(to_right,black_80%,transparent)]" />
        </div>
        <div className="gutter grid py-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-20">
          <motion.div {...rise()} className="lg:col-start-2">
            <h2 className="font-display text-[clamp(2.4rem,5vw,5rem)] leading-[0.9] tracking-wide">{t("Before You Pay Anyone on WhatsApp")}</h2>
            <p className="mt-4 text-base leading-[1.7] text-paper/90">{t("These four tricks turn up in every business group sooner or later. Share this with your staff and your parents as well.")}</p>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-x-8">
              {traps.map(([k, v]) => (
                <div key={k} className="border-t border-white/30 pt-3">
                  <dt className="text-lg font-semibold leading-snug">{t(k)}</dt>
                  <dd className="mt-1.5 text-base leading-[1.65] text-paper/90">{t(v)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-base leading-[1.7] text-paper/90">{t("Sagar’s courses are paid for in one place only, course.sagarbabar.com.")}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
