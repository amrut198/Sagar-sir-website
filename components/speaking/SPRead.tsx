"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const hosts = [
  { id: "colleges", name: "Colleges", text: ["A single talk rarely changes how students think about their careers. It works better when they have something to do afterwards: write a one-page business idea, interview the owner of a shop near the college, or test an idea for 30 days.", "Tell us which year the students are in. First-year and final-year students need very different sessions. If you would like several sessions across a term, a structured programme will suit you better than separate talks."] },
  { id: "associations", name: "MSME and trade associations", text: ["Your members are busy and practical. An evening session after business hours, on a clear topic such as cash flow or pricing, usually brings more owners than a morning seminar on growth.", "If you ask them in advance, many will bring their own numbers. That changes the whole session, because they can work on their own business while Sagar speaks."] },
  { id: "banks", name: "Banks and NBFCs", text: ["Owners who come to a bank’s event are often worried about loans and repayments. A talk on cash flow and working capital helps them, and it helps your loan book too.", "We will not turn the talk into a product pitch. People can tell, and they stop listening."] },
  { id: "companies", name: "Companies", text: ["For employees and alumni groups, “From Job to Business” works well. It is for people who think about starting something but do not want to resign without a plan.", "For sales teams, the selling talk can be changed to suit your product and your customers. Send us a few real objections your team hears, and Sagar will use them."] },
  { id: "forums", name: "Forums and conferences", text: ["If you already have investors and startup founders on the list, the small-business view is usually the one that is missing. Sagar can speak about what owners outside the startup world deal with every month.", "When the schedule is tight and there are many speakers, a fireside chat with a good moderator often goes down better than a fourth keynote in a row."] },
];

/* 8. Organiser's handbook: a list of organisers that stays on the left while the advice for each scrolls past on the right. */
export function SPHandbook() {
  const { rise } = useRise();
  return (
    <section aria-label="Advice for each kind of organiser" className="pt-16 lg:pt-24">
      <SectionHeading kicker="Who is inviting him?" title="What Works for Your Audience" />
      <div className="gutter grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="Kinds of organisers" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 border-y border-veil/15 py-3 lg:block">
            {hosts.map((h) => (
              <li key={h.id}>
                <a href={`#for-${h.id}`} className="inline-flex min-h-11 items-center text-base font-semibold text-bone underline-offset-4 hover:text-crimson-2 hover:underline">
                  {h.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-10 lg:gap-14">
          {hosts.map((h) => (
            <motion.article key={h.id} id={`for-${h.id}`} {...rise(0, 24)} className="scroll-mt-28">
              <h3 className="font-display text-[clamp(2.1rem,3.4vw,3.4rem)] leading-none tracking-wide text-bone">{h.name}</h3>
              {h.text.map((t) => (
                <p key={t} className="mt-3.5 max-w-3xl text-base leading-[1.75] text-mist lg:text-lg lg:leading-[1.7]">
                  {t}
                </p>
              ))}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

const home = [
  { head: "One idea they can remember", text: "Every session is built around one simple framework that people can recall without notes, such as Mindset, Foundation, Execution. If they remember only that a month later, it was still worth the hour." },
  { head: "Examples from shops they know", text: "He talks about kirana shops, tiffin services, agencies, farms and small workshops in an MIDC area. Stories about large global companies are easy to enjoy and hard to use on Monday." },
  { head: "Two or three things to do", text: "Before people leave the hall they have two or three actions on a slide or a printed sheet, small enough to finish within a week." },
];

/* 9. What people take home: a photo with a text card laid over its lower edge, wider than a caption and narrower than the photo. */
export function SPTakeaway() {
  const { rise } = useRise();
  return (
    <section aria-label="What your audience takes home" className="pt-16 lg:pt-24">
      <SectionHeading kicker="After the applause" title="What Your People Go Home With" aside={<p className="max-w-md text-base leading-relaxed text-mist">People clap for an inspiring talk and forget it by the weekend. Three things in every session help it last longer.</p>} />
      <div className="lg:mx-auto lg:max-w-5xl">
        <motion.div {...rise(0, 40)} className="relative h-72 overflow-hidden sm:h-[26rem] lg:h-[33rem] lg:rounded-2xl">
          <Image src="/images/gallery/reci-05.webp" alt="Sagar Babar speaking at Nutan Incubation Centre" fill sizes="(max-width: 1024px) 110vw, 64rem" quality={90} className="object-cover object-[50%_18%]" />
        </motion.div>
      </div>
      <motion.div {...rise(0.1)} className="gutter">
        <div className="relative z-10 -mt-14 grid gap-8 rounded-2xl bg-ink-2 p-6 ring-1 ring-veil/15 sm:p-9 lg:mx-auto lg:-mt-32 lg:max-w-6xl lg:grid-cols-3 lg:gap-12 lg:p-12">
          {home.map((h) => (
            <div key={h.head}>
              <h3 className="text-lg font-semibold leading-snug text-bone">{h.head}</h3>
              <p className="mt-2.5 text-base leading-[1.7] text-mist">{h.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* 10. Planning notes: plain paragraphs, the first words of each in crimson, two across. */
const planning = [
  { lead: "Talk to us for 15 minutes first.", text: "The best sessions begin with a short call. We ask who is in the audience, what they already know, what they are struggling with this year, and what you want them to do differently afterwards." },
  { lead: "Tell us who they are, along with how many.", text: "“200 people” does not tell us much. “200 first-year commerce students, mostly from rural Pune district, who have never thought about starting a business” changes the whole talk." },
  { lead: "Protect the question time.", text: "For a business audience, this is often the most useful part. Keep at least 15 minutes for it, even when the programme is running late." },
  { lead: "Keep the stage simple.", text: "A projector, a clicker and a microphone that works are enough for a talk. For a workshop, tables and printed worksheets matter more than a big screen." },
  { lead: "Decide what happens next.", text: "If you want people to keep learning, give them something to continue with. It can be a one-page sheet, a list of videos to watch, or our free WhatsApp community." },
  { lead: "Check whether it helped.", text: "A week later, ask a few people what they did differently because of the session. If several of them can name something, such as starting a cash sheet or calling old customers, the talk did its job." },
];

export function SPPlanning() {
  return (
    <section aria-label="Planning the session" className="pt-16 lg:pt-24">
      <SectionHeading kicker="From our side to yours" title="How to Plan a Good Session" />
      <div className="gutter grid gap-x-16 gap-y-7 lg:grid-cols-2 lg:gap-y-10">
        {planning.map((p) => (
          <p key={p.lead} className="text-base leading-[1.75] text-mist lg:text-lg lg:leading-[1.7]">
            <span className="font-serif text-[1.35em] italic leading-snug text-crimson-2">{p.lead}</span> {p.text}
          </p>
        ))}
      </div>
    </section>
  );
}
