"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { tpFaqs } from "./data";

const agenda = [
  { t: "30 min", k: "Each head reads one page", v: "Sales, profit, money used, and one worry. No slides, and nobody interrupts." },
  { t: "60 min", k: "One hard question", v: "Sent to everybody a week before. “Should we close packing?” The youngest head speaks first, and you speak last." },
  { t: "45 min", k: "Things between two departments", v: "Late orders, stock, credit. The two heads bring an answer and not a complaint about each other." },
  { t: "30 min", k: "People", v: "Who is ready for more? Who is tired? Who would we miss most, and who can do their work if they leave?" },
  { t: "15 min", k: "Promises", v: "Name, work and date. The next meeting opens with this list." },
];

/* 6. The leadership team: the joined tiles of "The Format" on the courses page, with his office photo as the first tile and the minutes as the large figures. */
export function TPTeam() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The monthly leadership meeting")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Three hours, once a month" title="A Team That Owns Its Numbers" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The heads already meet you, one by one, in your cabin. That makes you the only person who knows everything. Put them in one room once a month, and let them hear each other.")}</p>} />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-3">
          <li aria-hidden className="relative min-h-[18rem] sm:min-h-[20rem]">
            <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in his office with his team at work behind him" fill sizes="(max-width: 640px) 115vw, (max-width: 1024px) 90vw, 60vw" quality={90} className="object-cover object-[30%_20%]" />
          </li>
          {agenda.map((a, i) => (
            <motion.li key={a.k} {...rise(i * 0.06)} className="group flex flex-col bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7">
              <p className="font-display text-[3.4rem] leading-none tracking-wide text-crimson-2">{t(a.t)}</p>
              <h3 className="mt-auto pt-6 text-xl font-semibold leading-snug text-bone">{t(a.k)}</h3>
              <p className="mt-2 text-base leading-relaxed text-mist">{t(a.v)}</p>
            </motion.li>
          ))}
        </ol>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Miss one meeting on purpose in the first year.")}</span> {t("Let the heads run it and send you the list of promises. You will learn more from that page than from sitting in the room.")}</motion.p>
      </div>
    </section>
  );
}

const plan = [
  { k: "Where we will grow", v: "Hotels and caterers, from ₹6 crore to ₹11 crore, in Pune and two new cities. The brand grows with its present distributors." },
  { k: "What we will not do", v: "No fourth department. No new product range for eighteen months. No second factory until this one runs two full shifts." },
  { k: "Who will lead it", v: "The hotel head gets the vans and the cold room. A deputy is named for every department by next April." },
];

/* 7. Three years: he sits by the window across the full width, and the one-page plan stands in three columns on the dark lower part. */
export function TPPlan() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("A plan for three years on one page")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The owner’s own homework" title="Three Years on One Page" />
      <motion.div {...rise(0, 40)} className="relative isolate overflow-hidden bg-[#07070a] text-paper">
        <div className="relative h-72 sm:h-[26rem] lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <Image src="/images/sagar-lounge.webp" alt="Sagar Babar sitting by a window" fill sizes="(max-width: 1024px) 115vw, 100vw" quality={90} className="object-cover object-[28%_30%] lg:object-[50%_22%]" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] to-transparent to-50% lg:from-25% lg:via-[#07070a]/85 lg:via-45% lg:to-70%" />
        </div>
        <div className="gutter pb-10 lg:flex lg:min-h-[46rem] lg:flex-col lg:justify-end lg:pb-14">
          <p className="max-w-3xl font-serif text-[clamp(1.7rem,2.8vw,2.4rem)] italic leading-[1.18]">{t("If a head has to ask you whether a new idea fits, the page is not clear enough yet.")}</p>
          <dl className="mt-8 grid gap-x-10 gap-y-7 lg:grid-cols-3">
            {plan.map((p) => (
              <div key={p.k} className="border-t border-white/35 pt-5">
                <dt className="font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide">{t(p.k)}</dt>
                <dd className="mt-3 text-base leading-relaxed text-paper/90">{t(p.v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
      <motion.p {...rise()} className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("This is the snack company’s page.")}</span> {t("Write yours alone first, on an owner’s day. Then give it to the heads and ask them what is missing. The middle column is the hardest to write, and it saves the most money.")}</span></motion.p>
    </section>
  );
}

const years = [
  { y: "Year one", k: "Learn the Floor", v: "Three months each in billing, stock, dispatch and collection. She keeps a notebook of what slows people down, and suggests nothing yet. Staff watch if she does the boring work too.", img: "/images/course-sales-marketing.webp", pos: "50% 20%" },
  { y: "Year two", k: "Win One Thing", v: "One project with a clear figure, and nobody’s habits in the way. Old dues or dead stock are good choices. When the money comes to the bank, her next idea is heard differently.", img: "/images/course-linkedin.webp", pos: "46% 18%" },
  { y: "Year three", k: "Run a Department", v: "The same written limits as any other head, raised every six months. She reports to the leadership team on the same day as the others, and not at the dinner table.", img: "/images/course-canvas.webp", pos: "50% 20%" },
  { y: "Years four and five", k: "Take the Chair", v: "She leads the monthly meeting and you sit at the side. You keep a few decisions in writing, for example loans and new partners, and give those up one by one.", img: "/images/course-business-1.webp", pos: "46% 20%" },
];

/* 8. The next generation: four tall frames side by side. The one that is pointed at or chosen opens wide and shows its text; on phones all four are open, one below the other. */
export function TPFamily() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [on, setOn] = useState(0);
  return (
    <section aria-label={t("Handing over to the next generation")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A daughter joins the company, an example" title="Handing Over Takes Five Years" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("She has a good degree and has worked in another city. He has built this with thirty years of long days. Both are right about many things. The order below lets each of them see it.")}</p>} />
      <motion.ol {...rise(0, 40)} className="gutter flex flex-col gap-3 lg:h-[31rem] lg:flex-row">
        {years.map((s, i) => (
          <li key={s.k} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)} className={`relative isolate flex min-h-[27rem] flex-col justify-end overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none lg:min-h-0 lg:basis-0 ${on === i ? "lg:grow-[2.6]" : "lg:grow"}`}>
            <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} style={{ objectPosition: s.pos }} className="-z-20 object-cover" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-28% via-[#07070a]/80 via-46% to-transparent to-66%" />
            <div className="p-6">
              <p className="w-max max-w-full rounded bg-crimson px-2.5 py-0.5 text-base font-semibold leading-snug text-white">{t(s.y)}</p>
              <h3 className="mt-2.5 font-display text-[clamp(2.2rem,2.7vw,2.6rem)] lg:max-xl:text-[1.8rem] leading-[0.92] tracking-wide">
                <button type="button" onClick={() => setOn(i)} onFocus={() => setOn(i)} aria-expanded={on === i} className="text-left lg:min-h-[2em] lg:w-[7.2rem] xl:w-[8.6rem] lg:align-bottom max-lg:pointer-events-none">{t(s.k)}</button>
              </h3>
              <p className={`mt-3 text-base leading-snug text-paper/90 transition-opacity duration-500 lg:h-[10.4rem] lg:w-[17rem] xl:h-[6.9rem] xl:w-[25rem] lg:max-w-none ${on === i ? "lg:opacity-100 lg:delay-200" : "lg:opacity-0"}`}>{t(s.v)}</p>
            </div>
          </li>
        ))}
      </motion.ol>
      <motion.p {...rise()} className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Two mistakes break most handovers.")}</span> {t("The younger one tries to change the software, the logo and the staff in six months. The older one gives the title and keeps the signature. Agree on the limits at the beginning of every year, and both become less likely.")}</span></motion.p>
    </section>
  );
}

const paper = [
  { q: "Who owns how much?", a: "Today, and after you. If it is not written, every relative carries a different answer in their head." },
  { q: "Who works here, and for what salary?", a: "A family member who works gets a salary for the job. A family member who only owns gets a share of the profit. Do not mix the two." },
  { q: "Who decides when we disagree?", a: "One name for each area, and one person outside the family whom everybody agrees to listen to." },
  { q: "What happens if somebody falls ill, or wants to leave?", a: "How their share is valued, who may buy it, and over how many years they are paid." },
];

/* 9. On paper: a full crimson panel with four questions in large serif, two in a row. */
export function TPPaper() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What the family should settle in writing")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="While everybody is well and on good terms" title="Four Questions for the Family" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Most families answer these after an illness, a marriage or a quarrel. Then every answer looks like taking sides. Give them a few calm evenings now, and sign one paper with your CA and a lawyer.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <ol className="grid gap-x-14 gap-y-9 rounded-2xl bg-crimson p-6 text-white sm:p-10 lg:grid-cols-2 lg:p-14">
          {paper.map((p, i) => (
            <li key={p.q} className="border-t border-white/40 pt-5">
              <h3 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] italic leading-[1.1]">{i + 1}. {t(p.q)}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed">{t(p.a)}</p>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}

const talks = [
  { id: "oiziuHopi3A", who: "Vilas Shinde", v: "He turned farming into a ₹2,600 crore company.", title: "Vilas Shinde on turning farming into a ₹2,600 crore company", len: "1:33:11" },
  { id: "Th8L-mwMXKM", who: "Sunil Kulkarni", v: "He listed his company on the share market.", title: "Sunil Kulkarni on listing his company on the share market", len: "29:23" },
  { id: "C-20CxAVJwI", who: "Prathmesh Rane", v: "Business lessons from Shivaji Maharaj’s forts, which outlived the people who built them.", title: "Prathmesh Rane on business lessons from Shivaji Maharaj’s forts", len: "43:57" },
];

/* 10. Listen: one large talk above, three smaller ones in a row under it. */
export function TPListen() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Founders who went further")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="From Sagar’s podcast, in Marathi" title="Four Talks for an Owner’s Day" />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="grid gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-10">
          <Screen slot="tp-prasad" video={{ id: "KmK1s3d32Gc", title: "Dr. Prasad Pradhaan on going from ₹1 crore to ₹1,000 crore", len: "45:21" }} sizes="(max-width: 1024px) 100vw, 64vw" />
          <div>
            <h3 className="font-display text-[clamp(2.4rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide text-bone">{t("Start With Dr. Prasad Pradhaan")}</h3>
            <p className="mt-3 text-base leading-relaxed text-mist">{t("His subject is taking a company from ₹1 crore to ₹1,000 crore. While you listen, write down two things: which decisions still come only to you, and which one somebody else could take tomorrow.")}</p>
          </div>
        </motion.div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-5">
          {talks.map((x, i) => (
            <motion.li key={x.id} {...rise(i * 0.08)}>
              <Screen slot={`tp-${x.id}`} video={{ id: x.id, title: x.title, len: x.len }} small sizes="(max-width: 640px) 100vw, 33vw" />
              <h3 className="mt-3 text-lg font-semibold leading-snug text-bone">{t(x.who)}</h3>
              <p className="mt-1 text-base leading-relaxed text-mist">{t(x.v)}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 11. Mentorship: him on stage across the whole panel, with the offer on the dark right side. */
export function TPHelp() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Mentorship for this stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Somebody outside the company" title="Who Tells You That You Are Wrong?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("At this size, staff are careful, relatives have an interest and friends are polite. An owner needs one room where people read the numbers and say what they think.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0b0a0d] text-paper">
          <div className="relative h-64 sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:-z-10 lg:h-auto lg:w-[66%]">
            <Image src="/images/course-s1.webp" alt="Sagar Babar in conversation on an MEDC stage" fill sizes="(max-width: 1024px) 144vw, 100vw" quality={90} className="object-cover object-[22%_30%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0b0a0d] to-transparent to-40% lg:bg-gradient-to-l lg:to-60%" />
          </div>
          <div className="px-6 pb-8 pt-2 sm:px-9 lg:ml-[52%] lg:py-14 lg:pr-12">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide">{t("The 6-Month Mentorship")}</h3>
            <p className="mt-4 text-base leading-relaxed text-paper/90">{t("Sagar is co-founder and President of Comsense Technologies, which began in 2014 and works with 100+ clients in five countries. He reads your numbers as somebody who has to answer for his own.")}</p>
            <ul className="mt-6 divide-y divide-white/20 border-y border-white/20 text-base leading-relaxed">
              <li className="py-3.5">{t("Six group sessions of four hours each, with other owners who do not work for you.")}</li>
              <li className="py-3.5">{t("About 20 minutes on your own business in every session.")}</li>
              <li className="py-3.5">{t("A call every week from his team, on what you said you would do.")}</li>
            </ul>
            <p className="mt-6 text-base leading-relaxed text-paper/90">{t("Involve one person at home or at work, for example the son or daughter who is joining, so that the decisions reach daily work.")}</p>
            <Link href="/mentorship" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">{t("SEE THE MENTORSHIP")} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function TPFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions above ₹10 crore")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={tpFaqs} kicker="Heads, money and family" title="Questions From the Owner’s Chair" intro="A chief executive, investors, weak departments and children who may or may not join." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The snack company and the family on this page are made-up examples. Ownership, tax and succession differ for every family and structure, so take advice from your CA and a lawyer before you sign anything.")}</span></p>
    </section>
  );
}
