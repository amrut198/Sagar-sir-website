"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useState } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { motion } from "motion/react";
import { ArrowDown, Calculator, CalendarCheck, ChefHat, DoorOpen, Eye, Handshake, MessagesSquare, Phone, Store, UserCheck, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { PosterBackdrop } from "@/components/home/sections/CoursePoster";
import { crimson, ember, gold, rose, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useFinePointer, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import PosterRail from "@/components/course-page/PosterRail";
import { useRise } from "@/components/mentorship/MT";

const parts: { k: string; v: string; href: string; palette: Palette }[] = [
  { k: "Hire", v: "When, for what, and how to test them", href: "#when-to-hire", palette: crimson },
  { k: "Train", v: "What to do in their first 30 days", href: "#first-30-days", palette: ember },
  { k: "Pay", v: "A salary they can plan a home around", href: "#salary", palette: gold },
  { k: "Keep Them", v: "Why good people leave, and what stops it", href: "#why-they-leave", palette: rose },
];

/* The home page's Trusted Excellence card, used as a link. The card under the pointer grows and its neighbours move aside. */
function PartCards() {
  const { t } = useLanguage();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <ul className="rail -mx-[var(--gutter)] flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] py-8 sm:gap-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0 lg:pt-10">
      {parts.map((p, i) => {
        const shift = fine && !reduced && hovered !== null && hovered !== i ? (i < hovered ? -14 : 14) : 0;
        return (
          <motion.li key={p.k} className="relative w-[72vw] shrink-0 snap-center sm:w-[42vw] lg:w-auto" onHoverStart={() => setHovered(i)} onHoverEnd={() => setHovered(null)} initial={{ opacity: 0, y: reduced ? 0 : 40 }} animate={{ opacity: 1, y: 0, x: shift, scale: fine && !reduced && hovered === i ? 1.06 : 1, zIndex: hovered === i ? 10 : 1 }} transition={{ duration: 0.5, ease: EASE }}>
            <a href={p.href} onFocus={() => setHovered(i)} onBlur={() => setHovered(null)} className="group block rounded-lg">
              <span className="relative block aspect-video overflow-hidden rounded-lg ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,61,90,0.6)]">
                <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={p.palette}>
                    <span aria-hidden className="absolute -right-2 -top-6 font-display text-[8rem] leading-none text-white/[0.07] sm:text-[9rem]">{t(p.k)}</span>
                  </PosterBackdrop>
                </span>
                <span className="absolute inset-0 flex flex-col justify-end p-4">
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ff3d5a]">{t("Part {n}").replace("{n}", String(i + 1).padStart(2, "0"))}</span>
                  <span className="font-display text-2xl leading-none tracking-wide text-paper transition-transform duration-500 group-hover:-translate-y-1 sm:text-3xl">{t(p.k)}</span>
                  <span className="mt-1 text-sm text-paper/85">{t(p.v)}</span>
                </span>
                <span aria-hidden className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-white/40 bg-black/40 text-xs text-paper backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-paper group-hover:bg-paper group-hover:text-[#0b0a0d]">✓</span>
              </span>
              <span aria-hidden className="mt-2 block h-[3px] w-full overflow-hidden rounded bg-veil/15">
                <motion.span className="block h-full origin-left bg-crimson" initial={{ scaleX: reduced ? 1 : 0.04 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, delay: reduced ? 0 : 0.6 + i * 0.12, ease: EASE }} />
              </span>
            </a>
          </motion.li>
        );
      })}
    </ul>
  );
}

/* 1. Hero: he stands in his office with staff at work behind him; the title is on the dark side and four cards from the home page’s Trusted Excellence row overlap the lower edge. */
export function TEHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="te-title" className="relative isolate overflow-hidden">
      <motion.div className="relative -z-10 mt-20 h-80 sm:h-[30rem] lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:h-[min(46rem,88svh)] lg:w-[72%] lg:[mask-image:linear-gradient(to_right,transparent,black_38%)]" initial={{ opacity: 0, scale: reduced ? 1 : 1.06 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: EASE }}>
        <div className="absolute inset-0 [mask-image:linear-gradient(to_top,transparent,black_38%)]">
          <Image src="/images/sagar-office-team.webp" alt="Sagar Babar in his office, with staff working at their desks behind him" fill preload sizes="(max-width: 1024px) 108vw, 75vw" quality={90} className="object-cover object-[38%_20%] lg:object-[50%_20%]" />
          <span aria-hidden className="absolute inset-0 bg-black/25 light:bg-transparent" />
        </div>
      </motion.div>
      <div className="gutter -mt-5 sm:-mt-24 lg:mt-0 lg:pt-32">
        <div className="lg:max-w-[38rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-sm font-semibold text-crimson-2">
            <span className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Good people are hard to find, and harder to keep.")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="te-title" className="mt-4 font-display text-[clamp(3rem,7vw,6.4rem)] leading-[0.88] tracking-wide text-bone">
            {t("Team Management")} <span className="whitespace-nowrap font-serif text-[0.8em] normal-case italic tracking-normal text-crimson-2">{t("in Marathi")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 max-w-[33rem] text-base leading-relaxed text-bone/85">
            {t("The good boy at the counter left after six months for ₹2,000 more. The new one has asked you the same question four times today. Before you say “nobody wants to work”, check what he was told on his first day.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#when-to-hire" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("START WITH HIRING")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <Link href="/mentorship" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone backdrop-blur transition hover:border-bone">
              {t("GET HELP WITH MY TEAM")}
            </Link>
          </motion.div>
        </div>
        <PartCards />
      </div>
    </section>
  );
}

const sum = [
  { sign: "", v: "₹15,000", k: "15 new customers", t: "He uses the free hours to call offices and housing societies. Each new one leaves him ₹1,000 a month.", c: "text-paper" },
  { sign: "−", v: "₹12,000", k: "one salary", t: "A delivery person takes over four hours of cans, every day.", c: "text-paper" },
  { sign: "=", v: "₹3,000", k: "more every month", t: "The hire has paid for itself. If he had spent those hours resting, it would only be a cost.", c: "text-[#ff7a45]" },
];

/* 2. When to hire: one question, then one large sum across a glowing panel. */
export function TEWhen() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("When to hire")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Before you hire" title="What Will You Do With the Free Hours?" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Some owners hire too late. They do every delivery and every bill themselves, and then wonder why the business does not grow. Others hire too early, with no money for six months of salary. One sum tells you which one you are.")}</p>} />
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="relative isolate overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 sm:p-9 lg:p-12">
          <PosterBackdrop palette={ember} className="-z-10" />
          <p className="text-lg font-semibold">{t("An example: a man who delivers drinking water")}</p>
          <dl className="mt-7 grid gap-8 lg:grid-cols-3 lg:gap-6">
            {sum.map((s, i) => (
              <motion.div key={s.k} {...rise(0.15 + i * 0.15)} className="flex flex-col-reverse justify-end">
                <dt className="mt-2">
                  <span className="block text-lg font-semibold">{t(s.k)}</span>
                  <span className="mt-1 block max-w-sm text-base leading-relaxed text-paper/85">{t(s.t)}</span>
                </dt>
                <dd className={`whitespace-nowrap font-display text-[clamp(3.4rem,6vw,4.6rem)] leading-none tracking-wide ${s.c}`}>{s.sign && <span className="mr-3">{s.sign}</span>}{s.v}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
        <p className="mt-8 max-w-4xl font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.15] text-bone">{t("Hire when you can name the work they will take over, and the better work you will do in its place.")}</p>
      </motion.div>
    </section>
  );
}

const role = [
  { k: "One Purpose", v: "Say in one line why the job exists. “Deliver 80 cans a day on time, and collect the payments.”", chip: "Example: water delivery", img: "course-sales-marketing", pos: "50% 15%" },
  { k: "Five Tasks", v: "Write the most important ones, in order. If you end up with fifteen, you need two people.", chip: "In order of importance", img: "course-linkedin", pos: "40% 15%" },
  { k: "Ninety Days", v: "Describe what good work looks like after three months, in numbers where you can.", chip: "The first review", img: "course-bundle", pos: "40% 25%" },
  { k: "The Terms", v: "Hours, holidays, salary and incentive. Write them clearly, and give the person a copy.", chip: "Before day one", img: "course-canvas", pos: "50% 20%" },
  { k: "Teach or Not", v: "You can teach billing. You cannot teach honesty, being on time, or how a person speaks to customers.", chip: "Look for these first", img: "course-s4", pos: "64% 50%" },
];

/* 3. The role: the home page's Our Courses track. The page scroll moves five large posters sideways, one for each line of the role. */
export function TERole() {
  const { t } = useLanguage();
  return (
    <section aria-label={t("Write the role first")} className="pt-20 lg:pt-10">
      <PosterRail
        kicker="Before you look for the person"
        title="Write the Role"
        intro="“I need someone smart who can handle everything” is a wish. People hired for a wish rarely stay, because neither side knows what good work looks like. Write five lines in its place."
        label="line"
        slides={role.map((r, i) => (
          <motion.article key={r.k} className="group relative aspect-[4/5] w-[84vw] shrink-0 overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 transition-shadow duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] hover:ring-white/25 sm:aspect-[16/12] sm:w-[62vw] lg:aspect-auto lg:h-[66vh] lg:w-[46vw] xl:w-[42vw]" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px -10% 0px 0px" }} transition={{ duration: 0.9, ease: EASE }}>
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]">
              <Image src={`/images/${r.img}.webp`} alt={photoAlt(`/images/${r.img}.webp`)} fill sizes="(max-width: 1024px) 96vw, 50vw" quality={90} draggable={false} className="object-cover" style={{ objectPosition: r.pos }} />
            </div>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/65 via-35% to-black/20" />
            <span aria-hidden className="absolute left-5 top-5 flex items-center gap-2 sm:left-7 sm:top-7">
              <span className="font-display text-xl leading-none text-[#ff3d5a]">S</span>
              <span className="text-[10px] font-bold tracking-[0.34em] text-paper/80">{t("ORIGINAL")}</span>
            </span>
            <span aria-hidden className="absolute right-5 top-5 rounded border border-white/30 px-1.5 py-px text-[10px] font-bold sm:right-7 sm:top-7">{String(i + 1).padStart(2, "0")}</span>
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
              <p className="mb-2 text-sm font-semibold text-paper/85">{t("Line {n} of 5").replace("{n}", String(i + 1))}</p>
              <h3 className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.88] tracking-wide">{t(r.k)}</h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-paper/90">{t(r.v)}</p>
              <p className="mt-5 inline-flex min-h-10 items-center rounded-full border border-white/25 bg-black/40 px-4 text-sm font-semibold backdrop-blur">{t(r.chip)}</p>
            </div>
          </motion.article>
        ))}
        outro={
          <a href="#choosing" className="group flex aspect-[3/4] w-[70vw] shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-veil/20 px-6 text-center transition hover:border-crimson-2/60 sm:w-[44vw] lg:aspect-auto lg:h-[66vh] lg:w-[24vw]">
            <span className="flex size-16 items-center justify-center rounded-full border border-veil/25 text-bone transition group-hover:scale-110 group-hover:border-crimson-2 group-hover:text-crimson-2"><ArrowDown className="size-6" aria-hidden /></span>
            <span className="font-display text-3xl tracking-wide text-bone">{t("Now Find the Person")}</span>
            <span className="text-base text-mist">{t("Four small tasks that show how well they work")}</span>
          </a>
        }
      />
    </section>
  );
}

const tests: { icon: LucideIcon; job: string; test: string; look: string; palette: Palette; drop: string }[] = [
  { icon: Calculator, job: "Accountant", test: "Give ten real bills to enter.", look: "Look at the mistakes, and at whether they ask when a bill is not clear.", palette: gold, drop: "lg:mt-24" },
  { icon: Phone, job: "Salesperson", test: "Ask them to sell you your own product.", look: "Play a difficult customer. See if they listen before they reply.", palette: crimson, drop: "lg:mt-16" },
  { icon: ChefHat, job: "Cook", test: "Offer a paid trial day.", look: "Taste the food, and look at the kitchen when they finish.", palette: ember, drop: "lg:mt-8" },
  { icon: Store, job: "Counter staff", test: "Give a short paid trial at the counter.", look: "Watch how they greet a customer who is only looking.", palette: rose, drop: "" },
];

/* 4. Choosing: four job posters on rising steps, each with the task to give, and the two questions for a previous employer. */
export function TEChoose() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How to choose the right person")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="Test, do not only talk" title="Give Them a Small Task" />
      <p className="gutter max-w-3xl text-base leading-relaxed text-mist">{t("An interview tells you how well a person speaks. A task tells you how well they work. Ask your staff, suppliers, customers and the local ITI or college for names first. Then test everybody the same way.")}</p>
      <ul className="gutter mt-8 grid gap-4 sm:grid-cols-2 lg:-mt-4 lg:grid-cols-4">
        {tests.map((x, i) => (
          <motion.li key={x.job} {...rise(i * 0.1, 50)} className={`relative flex min-h-[21rem] flex-col overflow-hidden rounded-2xl p-6 text-paper ring-1 ring-white/10 lg:min-h-[25rem] ${x.drop}`}>
            <PosterBackdrop palette={x.palette} />
            <span className="relative grid size-14 place-items-center rounded-xl border bg-black/30" style={{ borderColor: `${x.palette.accent}66`, color: x.palette.accent }}><x.icon className="size-6" aria-hidden /></span>
            <h3 className="relative mt-auto pt-8 font-display text-[clamp(2.2rem,3vw,2.8rem)] leading-[0.92] tracking-wide">{t(x.job)}</h3>
            <p className="relative mt-3 text-lg font-semibold leading-snug">{t(x.test)}</p>
            <p className="relative mt-2 text-base leading-relaxed text-paper/80">{t(x.look)}</p>
          </motion.li>
        ))}
      </ul>
      <motion.div {...rise()} className="gutter mt-8 grid gap-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-14">
        <p className="text-base leading-relaxed text-mist"><span className="block text-lg font-semibold text-bone">{t("Then call one previous employer.")}</span> {t("Two questions are enough. After that, give a written offer, even for a small role.")}</p>
        <p className="grid gap-3 font-serif text-[clamp(1.6rem,3vw,2.5rem)] italic leading-[1.15] text-bone sm:grid-cols-2">
          <span>{t("“Would you hire them again?”")}</span>
          <span>{t("“Why did they leave?”")}</span>
        </p>
      </motion.div>
    </section>
  );
}

const days: { icon: LucideIcon; d: string; you: string; they: string; span: string }[] = [
  { icon: DoorOpen, d: "Day 1", you: "Introduce them to everyone. Explain the business, the customers and why their work matters.", they: "Meet the team, and ask questions.", span: "lg:col-span-3" },
  { icon: Eye, d: "Week 1", you: "Show the work first, then stand beside them while they try.", they: "Watch it being done, then do it with you.", span: "lg:col-span-3" },
  { icon: UserCheck, d: "Week 2", you: "Check once a day.", they: "Do the work alone.", span: "lg:col-span-2" },
  { icon: CalendarCheck, d: "Week 3", you: "Check every second day, and answer questions.", they: "Do the work, and bring you the problems.", span: "lg:col-span-2" },
  { icon: MessagesSquare, d: "Week 4", you: "Sit down for a short review.", they: "Say what is going well, what is hard and what they need.", span: "sm:col-span-2 lg:col-span-2" },
];

/* 5. The first 30 days: the joined tiles of "How the Courses Are Built" on the courses page, two wide and three narrow, each with your part and theirs. */
export function TEThirty() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("The first 30 days")} className="pt-20 lg:pt-24">
      <SectionHeading kicker="They decide early if they will stay" title="The First 30 Days" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Many small businesses show a new person around for ten minutes and expect good work from the next morning. A planned month takes only a few hours of your time, and saves the cost of hiring again.")}</p>} />
      <div className="gutter">
        <ol className="grid gap-px overflow-hidden rounded-2xl bg-veil/10 sm:grid-cols-2 lg:grid-cols-6">
          {days.map((r, i) => (
            <motion.li key={r.d} {...rise(i * 0.06)} className={`group bg-ink-2 p-6 transition-colors duration-500 hover:bg-ink-3 sm:p-7 ${r.span}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-display text-4xl leading-none text-crimson-2/80 transition-colors group-hover:text-crimson-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-veil/15 text-bone/80 transition-colors group-hover:border-crimson-2/50 group-hover:text-crimson-2"><r.icon className="size-5" aria-hidden /></span>
              </div>
              <h3 className={`mt-5 font-semibold leading-snug text-bone ${i < 2 ? "text-xl sm:text-2xl" : "text-lg"}`}>{t(r.d)}</h3>
              <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("You:")}</span> {t(r.you)}</p>
              <p className="mt-1.5 max-w-[60ch] text-base leading-relaxed text-mist"><span className="font-semibold text-crimson-2">{t("They:")}</span> {t(r.they)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const rules = [
  { k: "Pay on the same date", v: "Every month, without being asked. A late salary destroys trust faster than a low one." },
  { k: "Keep a fixed part", v: "A family plans its rent, school fees and ration around it. Do not make all of the pay depend on sales." },
  { k: "Add one simple incentive", v: "Only where the result can be measured. The person should be able to work it out themselves." },
];

/* 6. Salary: his photo as a poster with one month’s pay on it, and three rules in large type beside it. */
export function TESalary() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Salary and incentives")} className="pt-20 lg:pt-24">
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
        <motion.figure {...rise(0, 40)} className="relative isolate aspect-[4/5] overflow-hidden rounded-2xl text-paper ring-1 ring-white/10 sm:aspect-square lg:order-last">
          <Image src="/images/course-business-1.webp" alt="Sagar Babar in a blue suit" fill sizes="(max-width: 1024px) 96vw, 55vw" quality={90} className="-z-10 object-cover object-[50%_10%]" />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07070a] via-[#07070a]/80 via-35% to-transparent to-70%" />
          <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
            <span className="block text-base font-semibold text-paper/90">{t("Example: a salesman at a building materials shop")}</span>
            <span className="mt-1 block font-display text-[clamp(3.4rem,6vw,4.6rem)] leading-none tracking-wide text-[#d9b46a]">₹19,000</span>
            <span className="mt-3 grid grid-cols-2 gap-4 border-t border-white/20 pt-3 text-base leading-snug">
              <span><span className="block text-lg font-semibold">{t("₹15,000 fixed")}</span><span className="text-paper/85">{t("Paid every month")}</span></span>
              <span><span className="block text-lg font-semibold">{t("₹4,000 incentive")}</span><span className="text-paper/85">{t("2% of what he sells above ₹3 lakh. He sold ₹5 lakh.")}</span></span>
            </span>
          </figcaption>
        </motion.figure>
        <div>
          <motion.p {...rise()} className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson-2"><span className="h-px w-8 bg-crimson-2" /> {t("Salary and incentive")}</motion.p>
          <motion.h2 {...rise(0.05)} className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("Pay They Can Plan Around")}</motion.h2>
          <ul className="mt-7 space-y-6">
            {rules.map((r) => (
              <motion.li key={r.k} {...rise(0, 16)}>
                <h3 className="font-display text-[clamp(2rem,2.8vw,2.6rem)] leading-none tracking-wide text-bone">{t(r.k)}</h3>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-mist">{t(r.v)}</p>
              </motion.li>
            ))}
          </ul>
          <motion.p {...rise()} className="mt-7 flex max-w-xl gap-4 border-t border-veil/15 pt-5 text-base leading-relaxed text-mist"><Handshake className="mt-0.5 size-6 shrink-0 text-crimson-2" aria-hidden /><span><span className="font-semibold text-bone">{t("The shop earns first.")}</span> {t("It pays more only in the months it sells more. Remember that a person costs more than the salary: leave, training, contributions where they apply, and the weeks before they work at full speed.")}</span></motion.p>
        </div>
      </div>
    </section>
  );
}
