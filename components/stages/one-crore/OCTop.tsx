"use client";

import { photoAlt } from "@/lib/photo-alt";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { crimson, ember, gold, rose, silver, type Palette } from "@/components/home/sections/data";
import { EASE, SectionHeading, useReducedMotionPref } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";
import StageRow from "@/components/stages/StageRow";

/* 1. Hero: the third page of the stage family. He stands in the middle, between the title and a large crimson 3, and the six stages run along the bottom. */
export function OCHero() {
  const reduced = useReducedMotionPref();
  const { lang, t } = useLanguage();
  const rise = (delay: number) => ({ initial: { opacity: 0, y: reduced ? 0 : 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: EASE } });
  return (
    <section aria-labelledby="oc-title" className="relative isolate overflow-hidden lg:flex lg:min-h-[100svh] lg:flex-col">
      <div className="relative mt-20 h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:bottom-[5.6rem] lg:right-0 lg:top-20 lg:-z-10 lg:mt-0 lg:h-auto lg:w-[60%]">
        <motion.span aria-hidden className="absolute bottom-[-0.09em] right-[3%] select-none font-display leading-[0.8] text-crimson [font-size:26rem] sm:right-[14%] sm:[font-size:38rem] lg:right-[2%] lg:[font-size:min(50rem,98svh)]" initial={{ y: reduced ? 0 : "30%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: EASE }}>
          3
        </motion.span>
        <motion.div className="absolute inset-y-0 left-0 right-[24%] pt-4 lg:right-[22%] lg:pt-6" initial={{ y: reduced ? 0 : 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}>
          <div className="relative size-full">
            <Image src="/images/sagar-blazer.webp" alt="Sagar Babar in a navy blazer and white shirt" fill preload sizes="(max-width: 1024px) 90vw, 50vw" quality={90} className="object-contain object-bottom" />
          </div>
        </motion.div>
      </div>

      <div className="gutter pt-8 lg:flex lg:flex-1 lg:items-center lg:pb-8 lg:pt-28">
        <div className="lg:w-[41%] lg:max-w-[35rem]">
          <motion.p {...rise(0)} lang={lang} className="flex items-center gap-3 text-base font-semibold text-crimson-2">
            <span aria-hidden className="h-px w-8 shrink-0 bg-crimson-2" />
            {t("Business stages, 3 of 6")}
          </motion.p>
          <motion.h1 {...rise(0.08)} id="oc-title" className="mt-4 font-display text-[clamp(3.4rem,6.2vw,6.2rem)] leading-[0.88] tracking-wide text-bone">
            {t("₹10 Lakh")} <span className="whitespace-nowrap">{t("to ₹1 Crore")}</span> <span className="block font-serif text-[0.62em] normal-case italic leading-[1.02] tracking-normal text-crimson-2">{t("can a sale happen without you?")}</span>
          </motion.h1>
          <motion.p {...rise(0.16)} className="mt-5 text-base leading-relaxed text-bone/85">
            {t("You have hired your first few people and you are busy all day. Customers still ask for you by name. When you go away for a wedding, sales go down for a week.")}
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-6 flex flex-wrap gap-3">
            <a href="#one-enquiry" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-crimson px-7 text-sm font-bold tracking-[0.12em] text-white transition hover:bg-blaze-deep">
              {t("FOLLOW ONE ENQUIRY")} <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="#ninety-days" className="inline-flex min-h-12 items-center rounded-full border border-veil/25 bg-ink/50 px-7 text-sm font-bold tracking-[0.12em] text-bone transition hover:border-bone">
              {t("THE 90-DAY PLAN")}
            </a>
          </motion.div>
        </div>
      </div>

      <StageRow current={3} />
    </section>
  );
}

/* 2. Where you are: the owner's own sentence in large serif, his photo beside it, and what changes at this stage as running text. */
export function OCSigns() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Signs that you are at this stage")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="One to five people work with you" title="They Ask for You by Name" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <motion.div {...rise(0, 40)} className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/9] lg:aspect-auto lg:min-h-[31rem]">
          <Image src="/images/course-linkedin.webp" alt="Sagar Babar in his office" fill sizes="(max-width: 1024px) 96vw, 48vw" quality={90} className="object-cover object-[42%_18%]" />
        </motion.div>
        <div className="lg:py-2">
          <motion.p {...rise()} className="font-serif text-[clamp(1.8rem,3.4vw,3rem)] italic leading-[1.12] text-bone">{t("“The business is growing, and so are my problems.”")}</motion.p>
          <motion.div {...rise(0.08)} className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-mist">
            <p>{t("It once made you proud when somebody said, “I will speak only to you.” Today the same sentence keeps you at the shop till ten at night. You answer the call, you give the price, you remember who has not paid. If something is forgotten, it is because you forgot it.")}</p>
            <p>{t("Your team is not lazy. They are waiting for you, because every answer is in your head. That is why working harder does not help any more. You have already used all the hours you have.")}</p>
            <p><span className="font-semibold text-bone">{t("One thing matters most now:")}</span> {t("a way of selling that works when you are not in the room. Who picks up the enquiry, how fast, what they say, and who calls back.")}</p>
          </motion.div>
          <motion.dl {...rise(0.14)} className="mt-8 grid gap-x-10 border-t border-veil/15 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-base text-mist">{t("Your main job now")}</dt>
              <dd className="mt-1 text-lg font-semibold leading-snug text-bone">{t("Build a sales process that somebody else can run")}</dd>
            </div>
            <div className="max-sm:mt-5">
              <dt className="text-base text-mist">{t("The trap")}</dt>
              <dd className="mt-1 text-lg font-semibold leading-snug text-bone">{t("“Nobody else will do it properly, so I will do it”")}</dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

const steps: { t: string; who: string; mine: boolean; line: string; d: string; palette: Palette; img: string; pos: string }[] = [
  { t: "The First Call", who: "Your team member", mine: false, line: "“Which posts do you want to fill, and by when?”", d: "Write down the questions you ask on a good call. Four or five are enough: what they need, for whom, by when, and what they have tried. Anybody who can listen and take notes can ask them. Decide how fast an enquiry must be answered, and keep to it.", palette: crimson, img: "/images/course-canvas.webp", pos: "50% 22%" },
  { t: "The Common Questions", who: "Your team member", mine: false, line: "“What do you charge?” “How long does it take?”", d: "Customers ask the same ten questions every week. Write each answer once, in your own words, on one page. Your team stops running to you, and every customer hears the same thing.", palette: ember, img: "/images/course-sales-marketing.webp", pos: "52% 16%" },
  { t: "The Quotation", who: "Your team member, from your price list", mine: false, line: "“This includes the search, two rounds of interviews and one replacement.”", d: "Say what is included, what is not, the price, the advance and the last date. If the order is bigger than a limit you have set, it comes to you first. Below that limit, it goes out the same day.", palette: gold, img: "/images/course-bundle.webp", pos: "36% 34%" },
  { t: "The Follow-Up", who: "Your team member, on fixed dates", mine: false, line: "“Did you get a chance to look at it?”", d: "Call on day two. Send something useful on day five. Ask directly on day ten. Most owners follow up once, or never, because it lives in their memory. Put the next date beside every open quotation.", palette: rose, img: "/images/sagar-about.webp", pos: "45% 28%" },
  { t: "The Closing", who: "You", mine: true, line: "“Shall we begin on Monday?”", d: "This is where your experience is worth the most. You join for twenty minutes, with the notes in front of you, and the customer has already been looked after well. Later, somebody else will do this too.", palette: silver, img: "/images/course-business-1.webp", pos: "45% 24%" },
];

/* 3. One enquiry: the large opening rows of the home page's Multi-Dimensional Expertise, one for each step of a sale, with the person who handles it. */
export function OCEnquiry() {
  const { t } = useLanguage();
  const reduced = useReducedMotionPref();
  const timer = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <section aria-label={t("One enquiry, step by step")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="A small HR consultancy, an example" title="One Enquiry, Five Steps, One of Them Yours" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("She used to take every call herself. Then she wrote a short script, a list of answers and three follow-up dates. Now a new team member handles the first four steps, and she joins at the end.")}</p>} />
      <ol className="gutter" onPointerLeave={() => window.clearTimeout(timer.current)}>
        {steps.map((s, i) => {
          const on = open === i;
          return (
            <motion.li
              key={s.t}
              className="relative border-t border-veil/15 last:border-b"
              initial={{ opacity: 0, y: reduced ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.8, delay: reduced ? 0 : i * 0.07, ease: EASE }}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                window.clearTimeout(timer.current);
                timer.current = window.setTimeout(() => setOpen(i), 110);
              }}
            >
              <motion.span aria-hidden className="absolute inset-x-0 -top-px h-px origin-left" style={{ background: s.palette.accent }} initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }} />
              <button type="button" aria-expanded={on} onFocus={() => setOpen(i)} onClick={() => setOpen(i)} className="block w-full py-4 text-left sm:py-5">
                <span className={`flex items-center gap-4 transition-opacity duration-500 sm:gap-8 ${on ? "" : "opacity-65"}`}>
                  <span className="relative block min-w-0 flex-1 font-display uppercase leading-[0.92] tracking-wide [font-size:clamp(2rem,5vw,4.6rem)]">
                    <span className={`text-outline block transition-opacity duration-300 ${on ? "opacity-0" : ""}`} style={{ WebkitTextStrokeColor: "color-mix(in oklab, var(--bone) 70%, transparent)", WebkitTextStrokeWidth: "1px" }}>{t(s.t)}</span>
                    <motion.span aria-hidden className={`absolute inset-0 block ${s.mine ? "text-crimson-2" : "text-bone"}`} initial={false} animate={{ clipPath: on ? "inset(-20% 0% -20% 0%)" : "inset(-20% 100% -20% 0%)" }} transition={{ duration: reduced ? 0 : 0.7, ease: EASE }}>{t(s.t)}</motion.span>
                  </span>
                  <span className={`hidden max-w-[14rem] text-right text-base leading-snug md:block ${s.mine ? "font-bold text-crimson-2" : "text-mist"}`}>{t(s.who)}</span>
                  <motion.span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border sm:size-13" initial={false} animate={{ rotate: on ? 45 : 0, borderColor: on ? s.palette.accent : "rgba(128,128,128,0.35)", backgroundColor: on ? s.palette.accent : "rgba(0,0,0,0)", color: on ? "#07070a" : "var(--bone)" }} transition={{ duration: 0.45, ease: EASE }}>
                    <ArrowUpRight className="size-5" />
                  </motion.span>
                </span>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.span className="block overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}>
                      <span className="grid gap-5 pb-3 pt-5 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-10">
                        <span className="relative block aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-white/15">
                          <Image src={s.img} alt={photoAlt(s.img)} fill sizes="(max-width: 768px) 100vw, 26rem" quality={90} style={{ objectPosition: s.pos }} className="object-cover" />
                        </span>
                        <span className="block max-w-2xl">
                          <span className={`block text-base font-bold md:hidden ${s.mine ? "text-crimson-2" : "text-mist"}`}>{t(s.who)}</span>
                          <span className="block font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] italic leading-[1.2] text-bone max-md:mt-2">{t(s.line)}</span>
                          <span className="mt-3 block text-base leading-relaxed text-bone/80">{t(s.d)}</span>
                        </span>
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

const months = [
  { k: "Enquiries that came in", v: ["40", "42", "41"] },
  { k: "Sales she closed herself", v: ["8", "6", "3"] },
  { k: "Sales closed by her team member", v: ["0", "3", "7"], hot: true },
  { k: "Average order", v: ["₹45,000", "₹45,000", "₹45,000"] },
  { k: "New work booked", v: ["₹3,60,000", "₹4,05,000", "₹4,50,000"] },
  { k: "Money clients owe for over 60 days", v: ["₹6,00,000", "₹4,10,000", "₹2,50,000"] },
];

/* 4. The numbers: the comparison table of the courses page, three months side by side with the last one lit. */
export function OCNumbers() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Four numbers to watch")} className="pt-20 lg:pt-28">
      <SectionHeading kicker="The same consultancy, three months" title="The Month She Closed Only Three" aside={<p className="max-w-2xl text-base leading-relaxed text-mist">{t("Watch four numbers at this stage: enquiries, how many become sales, the average order, and how much you are owed. Then add one more line and look at who closed the sale.")}</p>} />
      <motion.div {...rise(0, 30)} className="gutter">
        <table className="w-full border-separate border-spacing-0 text-left">
          <caption className="sr-only">{t("Sales figures of an example consultancy over three months")}</caption>
          <thead>
            <tr>
              <td className="pb-4" />
              {["Month 1", "Month 2", "Month 3"].map((m, i) => (
                <th key={m} scope="col" className={`px-1.5 pb-4 pt-4 text-right align-bottom font-display text-[1.25rem] font-normal leading-none tracking-wide text-bone sm:px-6 sm:text-[1.7rem] ${i === 2 ? "rounded-t-2xl bg-crimson-2/[0.07]" : ""} ${i === 1 ? "max-sm:hidden" : ""}`}>{t(m)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {months.map((r, ri) => (
              <tr key={r.k} className="group">
                <th scope="row" className={`border-t border-veil/10 py-4 pr-3 text-base leading-snug transition-colors group-hover:bg-veil/[0.03] sm:text-lg ${r.hot ? "font-bold text-crimson-2" : "font-semibold text-bone"}`}>{t(r.k)}</th>
                {r.v.map((v, i) => (
                  <td key={i} className={`whitespace-nowrap border-t border-veil/10 px-1.5 py-4 text-right font-display text-[1.35rem] leading-none tracking-wide sm:px-6 sm:text-[2rem] ${i === 2 ? "bg-crimson-2/[0.07]" : ""} ${i === 2 && ri === months.length - 1 ? "rounded-b-2xl" : ""} ${i === 1 ? "max-sm:hidden" : ""} ${r.hot ? "text-crimson-2" : i === 2 ? "text-bone" : "text-mist"}`}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist"><span className="font-semibold text-bone">{t("She sold more by selling less.")}</span> {t("In the third month the business booked ₹90,000 more than in the first, with almost the same number of enquiries. The extra sales were always there. Nobody had been calling those people back. Look at this table for ten minutes every Monday, together with the person who fills it.")}</p>
      </motion.div>
    </section>
  );
}
