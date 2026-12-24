"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import PosterRail from "@/components/course-page/PosterRail";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { RailButtons } from "@/components/home/sections/Rail";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import Faq from "@/components/home/sections/Faq";
import { useRise } from "@/components/mentorship/MT";
import { Screen } from "@/components/videos/Player";
import { tnFaqs } from "./data";

const managers: { who: string; k: string; before: string; after: string; v: string; keep: string; fig: string; figK: string; palette: Palette }[] = [
  { who: "Production", k: "Decides on the Floor", before: "Every repair waits for your call", after: "Up to ₹15,000, no call", v: "Plans the week, moves people between lines, checks quality before dispatch and gets machines repaired. The next time the cutting machine stops, the part is bought before you have heard about it.", keep: "New machines, and any delivery date already promised to a large customer.", fig: "22 of 24", figK: "kitchens sent on the promised day last week", palette: crimson },
  { who: "Sales", k: "Closes Without You", before: "Every quotation comes to you", after: "Up to 7% discount, no call", v: "Runs the enquiry list, the site visits and the follow-up. Quotes from a price list that you both agreed on. You meet customers when it helps the customer, and you are no longer needed for a signature.", keep: "The price list, and your five largest customers.", fig: "₹8.6 lakh", figK: "of new orders booked, against a target of ₹8 lakh", palette: ember },
  { who: "Accounts", k: "Gets the Money In", before: "You make the awkward calls", after: "A call on day 31 and day 45", v: "Sends bills on the day of dispatch, reminds every customer on fixed days, and pays suppliers from a list you approve once a week. Customers pay sooner when the reminder is a routine and not a favour.", keep: "Loans, and any single payment above ₹2 lakh.", fig: "₹6.9 lakh", figK: "collected last week, out of ₹7.5 lakh that was due", palette: gold },
  { who: "Purchase and stores", k: "Buys Before It Runs Out", before: "You bargain with every supplier", after: "Listed items up to ₹1 lakh", v: "Keeps a list of approved items, suppliers and rates, and orders when stock touches the fixed level. Compares rates for the ten most used items every three months.", keep: "A new supplier for boards and hardware, because that changes the quality of every kitchen.", fig: "16 days", figK: "of boards in the store, with a target of 15 to 20", palette: rose },
];

/* 6. Four managers: the home page's Case Studies panel. The tabs under it choose the manager; before and after stand in two labels, and that person's one number is on the right. */
export function TNManagers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const [on, setOn] = useState(0);
  return (
    <section aria-label={t("What each manager can decide")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The same factory, one year later" title="Four Managers, Four Areas" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("These four areas cover most of the calls that reach an owner. Each manager has a rupee limit, one number to answer for, and a short list of things that still come to you.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid">
          {managers.map((m, i) => (
            <article key={m.who} id={`tn-manager-${i}`} role="tabpanel" aria-labelledby={`tn-tab-${i}`} className={`relative isolate col-start-1 row-start-1 grid gap-8 overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 transition-opacity duration-500 motion-reduce:transition-none sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.5fr)] lg:gap-14 lg:p-12 ${on === i ? "visible opacity-100" : "invisible opacity-0"}`}>
              <PosterBackdrop palette={m.palette} className="-z-10" />
              <div>
                <p className="text-lg font-semibold">{t("{name} manager").replace("{name}", t(m.who))}</p>
                <h3 className="mt-3 font-display text-[clamp(2.5rem,4.6vw,4.2rem)] leading-[0.92] tracking-wide">{t(m.k)}</h3>
                <div className="mt-6 flex flex-wrap items-center gap-2 text-base">
                  <span className="rounded-full border border-white/25 bg-black/30 px-4 py-1.5 text-paper/85">{t(m.before)}</span>
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                  <span className="rounded-full bg-paper px-4 py-1.5 font-semibold text-[#0b0a0d]">{t(m.after)}</span>
                </div>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/90">{t(m.v)}</p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/90"><span className="font-semibold text-paper">{t("Still yours:")} </span>{t(m.keep)}</p>
              </div>
              <div className="self-end border-t border-white/25 pt-5 lg:border-l lg:border-t-0 lg:pb-2 lg:pl-10 lg:pt-0">
                <p className="text-base font-semibold">{t("The number they answer for")}</p>
                <p className="mt-2 font-display text-[clamp(3.2rem,5vw,4.6rem)] leading-none tracking-wide">{t(m.fig)}</p>
                <p className="mt-2 max-w-xs text-base leading-snug text-paper/85">{t(m.figK)}</p>
              </div>
            </article>
          ))}
        </div>
        <div role="tablist" aria-label={t("Choose a manager")} className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {managers.map((m, i) => (
            <button key={m.who} type="button" role="tab" id={`tn-tab-${i}`} aria-selected={on === i} aria-controls={`tn-manager-${i}`} onClick={() => setOn(i)} className={`min-h-12 rounded-xl px-4 py-3 text-left ring-1 transition duration-300 ${on === i ? "bg-crimson text-white ring-crimson" : "bg-veil/[0.03] text-bone ring-veil/15 hover:bg-veil/[0.07]"}`}>
              <span className="block text-base font-semibold leading-snug">{t(m.who)}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* 7. The first mistake: two joined panels, the same wrong order answered in two ways, with the owner's words in large serif and what it leads to under them. */
export function TNMistake() {
  const { t } = useLanguage();
  const { rise } = useRise();
  const ways = [
    { k: "Take it back", q: "“From now on, I will check every order again.”", v: ["The loss stays the same: ₹22,000.", "The purchase manager goes back to asking about everything, and the other three watch and learn.", "In a few months you have four assistants with managers’ salaries."], hot: false },
    { k: "Ask three questions", q: "“What happened? What will you change? What do you need from me?”", v: ["He finds that two shades have nearly the same code, and adds the photo of the shade to every order.", "The sheets are kept for a smaller job in the next month, so part of the money comes back.", "You leave the limit where it was. That is the part everybody remembers."], hot: true },
  ];
  return (
    <section aria-label={t("When a manager makes the first mistake")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="It will happen, usually in the second month" title="The First Mistake Is Your Test" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("The purchase manager orders laminate sheets for ₹22,000 in the wrong shade. The order was inside his limit. By evening the whole office knows, and everybody is waiting to see what you will do.")}</p>} />
      <div className="gutter">
        <div className="grid overflow-hidden rounded-2xl lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {ways.map((w, i) => (
            <motion.div key={w.k} {...rise(i * 0.1)} className={`p-6 sm:p-10 ${w.hot ? "bg-crimson text-white" : "bg-ink-2 text-bone"}`}>
              <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide">{t(w.k)}</h3>
              <p className="mt-4 font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] italic leading-[1.2]">{t(w.q)}</p>
              <ul className={`mt-6 border-t ${w.hot ? "border-white/35" : "border-veil/15"}`}>
                {w.v.map((v) => (
                  <li key={v} className={`border-b py-3.5 text-base leading-relaxed last:border-b-0 last:pb-0 ${w.hot ? "border-white/35" : "border-veil/15 text-mist"}`}>{t(v)}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.p {...rise()} className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("Somebody else will do it differently from you, and sometimes worse.")}</span> {t("That is the price of a business that can grow bigger than one person. If the same mistake comes a third time, then change the person’s job, not the system.")}</motion.p>
      </div>
    </section>
  );
}

const board: { fig: string; k: string; v: string; who: string; palette: Palette }[] = [
  { fig: "₹8.6 lakh", k: "New orders", v: "Target ₹8 lakh. Two large quotations are still open.", who: "Sales", palette: crimson },
  { fig: "₹6.9 lakh", k: "Money collected", v: "₹7.5 lakh was due. One builder has asked for ten more days.", who: "Accounts", palette: ember },
  { fig: "22 / 24", k: "Sent on time", v: "Two kitchens waited for hinges. Both customers were told in advance.", who: "Production", palette: gold },
  { fig: "16 days", k: "Boards in stock", v: "Target 15 to 20. Nothing to do.", who: "Purchase", palette: rose },
  { fig: "5 weeks", k: "Cash in hand", v: "If no money came in, the bank could pay all costs for five weeks.", who: "Accounts", palette: silver },
];

/* 8. Monday: the home page's Trusted Excellence rail. One card per number, with the person who reads it out, and a crimson line that fills under each. */
export function TNMonday() {
  const { t } = useLanguage();
  const { reduced, rise } = useRise();
  const rail = useRef<HTMLDivElement>(null);
  return (
    <section aria-label={t("The Monday review")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Forty minutes, every Monday at ten" title="See Everything Without Being There" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("You can stop checking all day when you know that you will see the truth once a week. Five numbers, each read out by the person who owns it. A sample Monday at the factory:")}</p>} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto pb-3 pt-2">
          {board.map((b, i) => (
            <motion.article key={b.k} {...rise(i * 0.07, 40)} className="group w-[78vw] shrink-0 snap-start sm:w-[21rem]">
              <div className="relative flex h-[19rem] flex-col justify-between overflow-hidden rounded-lg p-6 text-paper ring-1 ring-white/10 transition duration-500 group-hover:ring-[#ff3d5a]/60">
                <PosterBackdrop palette={b.palette} />
                <p className="relative text-base font-semibold">{t("{name} reads out").replace("{name}", t(b.who))}</p>
                <div className="relative">
                  <p className="font-display text-[3.8rem] leading-none tracking-wide">{t(b.fig)}</p>
                  <h3 className="mt-1 text-lg font-semibold">{t(b.k)}</h3>
                  <p className="mt-1.5 min-h-[4.5rem] text-base leading-snug text-paper/85">{t(b.v)}</p>
                </div>
              </div>
              <span aria-hidden className="mt-2 block h-[3px] overflow-hidden rounded bg-veil/15">
                <motion.span className="block h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: reduced ? 0 : 0.3 + i * 0.12 }} />
              </span>
            </motion.article>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
      <div className="gutter mt-8 grid gap-x-12 gap-y-6 lg:grid-cols-3">
        {[
          { k: "First, only the numbers.", v: "Ten minutes. No stories and no reasons yet. A number that is on target gets one line." },
          { k: "Then the two that are off.", v: "Twenty minutes. The manager says what they will do and by which day. You ask questions and you do not solve it for them." },
          { k: "Last, one thank you.", v: "Say who did what well, by name. Write the promises down, because next Monday begins with that list." },
        ].map((a, i) => (
          <motion.p key={a.k} {...rise(i * 0.08)} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(a.k)}</span><span className="mt-1.5 block">{t(a.v)}</span></motion.p>
        ))}
      </div>
    </section>
  );
}

const steps: { y: string; k: string; v: string; img: string; pos: string; h: string }[] = [
  { y: "First year", k: "Runs the Area", v: "One written page, one number, a fixed salary. A small raise when the number holds for six months.", img: "/images/course-sales-marketing.webp", pos: "50% 15%", h: "lg:h-[25rem]" },
  { y: "Second year", k: "Builds the Team", v: "Chooses their own people, trains a deputy and spends a yearly budget without asking for every bill.", img: "/images/course-canvas.webp", pos: "50% 15%", h: "lg:h-[28rem]" },
  { y: "Third year", k: "Shares the Result", v: "A yearly bonus linked to the area’s number, by a rule they can calculate themselves. A seat when you plan next year.", img: "/images/course-business-1.webp", pos: "46% 15%", h: "lg:h-[31rem]" },
];

/* 9. Good people: the home page's rising Who I Work With posters, three years of one manager's growth. */
export function TNGrow() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to keep good managers")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Why senior people resign" title="Good Managers Leave When Nothing Is Next" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("They will say that the other company pays more. Often the real reason is older: the same chair, the same work, and no more say than three years ago. Show them the next step before somebody else does.")}</p>} />
      <ol className="gutter grid items-end gap-4 lg:grid-cols-3">
        {steps.map((s, i) => (
          <motion.li key={s.k} {...rise(i * 0.1, 50)} className={`relative isolate flex h-[27rem] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-7 ${s.h}`}>
            <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 1024px) 96vw, 40vw" quality={90} style={{ objectPosition: s.pos }} className="-z-20 object-cover" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-25% via-[#07070a]/70 via-45% to-transparent to-65%" />
            <p className="w-max rounded bg-crimson px-2.5 py-0.5 text-base font-semibold text-white">{t(s.y)}</p>
            <h3 className="mt-2.5 font-display text-[clamp(2.4rem,3.4vw,3.2rem)] leading-[0.92] tracking-wide">{t(s.k)}</h3>
            <p className="mt-2.5 text-base leading-snug text-paper/90">{t(s.v)}</p>
          </motion.li>
        ))}
      </ol>
      <motion.p {...rise()} className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-3xl"><span className="font-semibold text-bone">{t("Ask each senior person one question this month:")}</span> {t("“What would you like to be deciding a year from now?” If you have no answer for them, they are already looking for one. Reasons for leaving at every level are on the")} <Link href="/topics/team#why-they-leave" className="text-bone underline decoration-crimson-2 underline-offset-4 hover:text-crimson-2">{t("team page")}</Link>.</span></motion.p>
    </section>
  );
}

const jobs = [
  { k: "Sit With Your Largest Customers", v: "One visit a week, with nothing to sell. Ask what will change for them next year. No manager can bring you this answer.", img: "/images/course-s1.webp", pos: "24% 30%" },
  { k: "Prepare the Next Manager", v: "Two hours a week with one person who could run an area in a year. Take them to a customer, a bank, a difficult meeting.", img: "/images/course-linkedin.webp", pos: "48% 15%" },
  { k: "Read the Money Alone", v: "One quiet morning a month with the profit of each line, the dues and the loan. Decide one thing, and write it down.", img: "/images/sagar-lounge.webp", pos: "24% 40%" },
  { k: "Start One New Thing a Quarter", v: "A product, a city, a machine. Only one at a time, and with a manager’s name against it from the first day.", img: "/images/course-bundle.webp", pos: "36% 30%" },
];

/* 10. The owner's own work: the home page's Our Courses track. Four large posters that the page scroll moves sideways, then one crimson card with the test. */
export function TNYourWeek() {
  const { t } = useLanguage();
  const slides: ReactNode[] = jobs.map((j, i) => (
    <article key={j.k} className="relative isolate flex h-[27rem] w-[80vw] flex-col justify-end overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:w-[24rem] sm:p-8 lg:h-[min(32rem,68vh)] lg:w-[27rem]">
      <Image src={j.img} alt={photoAlt(j.img)} fill sizes="(max-width: 1024px) 122vw, 62rem" quality={90} style={{ objectPosition: j.pos }} className="pointer-events-none -z-20 object-cover" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] from-28% via-[#07070a]/75 via-48% to-transparent to-68%" />
      <p className="font-display text-3xl leading-none text-[#ff3d5a]">{String(i + 1).padStart(2, "0")}</p>
      <h3 className="mt-2 font-display text-[clamp(2.2rem,3vw,2.8rem)] leading-[0.92] tracking-wide">{t(j.k)}</h3>
      <p className="mt-3 text-base leading-snug text-paper/90">{t(j.v)}</p>
    </article>
  ));
  return (
    <section aria-label={t("The owner's new job")} className="pt-20 lg:pt-28">
      <PosterRail
        kicker="What to do with the empty hours"
        title="Your Own Job Changes Too"
        intro="When the calls stop, many owners feel useless for a few weeks and start checking bills again. Fill the hours with work that only you can do."
        label="Job"
        slides={slides}
        outro={
          <article className="flex h-[27rem] w-[80vw] flex-col justify-between rounded-2xl bg-crimson p-6 text-white sm:w-[24rem] sm:p-8 lg:h-[min(32rem,68vh)]">
            <h3 className="font-display text-[clamp(2.6rem,3.6vw,3.4rem)] leading-[0.92] tracking-wide">{t("Then Go Away for a Week")}</h3>
            <div className="space-y-4 text-base leading-relaxed">
              <p>{t("Leave one number for emergencies, and say what counts as one: fire, accident, police. Nothing else.")}</p>
              <p>{t("When you return, look at the five numbers. If they held, you own a business. If one of them fell, you know which page to write next.")}</p>
            </div>
          </article>
        }
      />
    </section>
  );
}

const wait = [
  { k: "A chief executive from a large company.", v: "They are used to departments and reports that you do not have yet. First make four areas work with the people you know." },
  { k: "Titles for everybody.", v: "Three vice presidents in an office of forty make the next real promotion impossible." },
  { k: "A second factory or city.", v: "Wait until the first one has run for a month on the Monday review alone." },
  { k: "A relative in the middle.", v: "If family members give orders in a manager’s area, the written page is worth nothing. Give them an area of their own." },
];

/* 11. What can wait: four things as running text on the left, and one founder on letting go, large on the right. */
export function TNWait() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What can wait")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="Not this year" title="What Can Wait, and One Talk to Hear" />
      <div className="gutter grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <ul className="space-y-6 max-lg:order-last lg:pt-1">
          {wait.map((l) => (
            <motion.li key={l.k} {...rise(0, 16)} className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold leading-snug text-bone">{t(l.k)}</span><span className="mt-1 block">{t(l.v)}</span></motion.li>
          ))}
        </ul>
        <motion.div {...rise(0, 40)}>
          <Screen slot="tn-pankajj" video={{ id: "kRtvjvVbM9U", title: "Pankajj Ghode on letting go of ego to grow in business", len: "1:16:36" }} sizes="(max-width: 1024px) 100vw, 58vw" />
          <h3 className="mt-4 font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t("Pankajj Ghode on letting go of ego")}</h3>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-mist">{t("A conversation from Sagar’s podcast about why an owner must let go of ego for the business to grow. Listen to it on the evening before you hand over the first area. In Marathi.")}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* 12. Mentorship: one wide panel, him in conversation on stage on the left and the program in three figures on the right. */
export function TNHelp() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Mentorship for this stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="If you want somebody beside you" title="Letting Go Is Easier With a Witness" />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="grid overflow-hidden rounded-2xl bg-crimson text-white lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="relative min-h-[20rem] sm:min-h-[26rem]">
            <Image src="/images/course-s4.webp" alt="Sagar Babar in a yellow T-shirt at his desk in the evening" fill sizes="(max-width: 1024px) 130vw, 80vw" quality={90} className="object-cover object-[60%_30%]" />
          </div>
          <div className="p-6 sm:p-10 lg:p-12">
            <h3 className="font-display text-[clamp(2.4rem,4vw,3.8rem)] leading-[0.92] tracking-wide">{t("The 6-Month Mentorship")}</h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed">{t("Sagar co-founded Comsense Technologies in 2014. It now works with 100+ clients in five countries, so hiring, delegation and getting other people to own a target are his questions too. In the mentorship you work on yours.")}</p>
            <dl className="mt-7 grid gap-5 border-y border-white/35 py-6 sm:grid-cols-3">
              {[["6 sessions", "Four hours each, in a small group with Sagar"], ["20 minutes", "On your own business in every session"], ["Every week", "A review call from his team on what you promised"]].map(([a, b]) => (
                <div key={a} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-base leading-snug">{t(b)}</dt>
                  <dd className="font-display text-[2.2rem] leading-none tracking-wide">{t(a)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-xl text-base leading-relaxed">{t("Bring one manager’s name and the list of five calls to the first session. Joining is by application.")}</p>
            <Link href="/mentorship" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-paper px-7 text-sm font-bold tracking-[0.12em] text-[#0b0a0d] transition hover:bg-white">{t("SEE THE MENTORSHIP")} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* The site's standard FAQ. */
export function TNFaq() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Questions at the ₹2 to ₹10 crore stage")} className="pb-14 pt-20 sm:pb-20 lg:pt-28">
      <Faq items={tnFaqs} kicker="Managers, trust and family" title="Questions About Letting Managers Manage" intro="Authority, mistakes, promotions and the first week you spend away." />
      <p className="gutter mt-6 text-base leading-relaxed text-mist"><span className="block max-w-4xl">{t("The kitchen factory on this page is a made-up example, and its limits and weekly figures are samples. Set your own with your accountant.")}</span></p>
    </section>
  );
}
