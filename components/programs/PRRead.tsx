"use client";

import { useLanguage } from "@/app/i18n";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

/* 9. Workshop or mentorship: two photos meet on a slanted edge, one afternoon on the left and six months on the right. */
export function PRWorkshop() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Workshop or mentorship")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Two of the four, side by side" title="Workshop or Mentorship?" />
      <div className="gutter">
        <motion.div {...rise(0, 40)} className="relative h-64 sm:h-96 lg:h-[30rem]">
          <div className="absolute inset-0 overflow-hidden rounded-2xl [clip-path:polygon(0_0,56%_0,44%_100%,0_100%)]">
            <Image src="/images/gallery/satara-06.webp" alt="A speaker addressing a hall of students" fill sizes="(max-width: 1024px) 108vw, 96vw" quality={90} className="object-cover object-[20%_50%]" />
          </div>
          <div className="absolute inset-0 overflow-hidden rounded-2xl [clip-path:polygon(57%_0,100%_0,100%_100%,45%_100%)]">
            <div className="absolute inset-y-0 right-0 w-[56%]">
              <Image src="/images/course-canvas.webp" alt="Sagar Babar at an office desk with a laptop" fill sizes="(max-width: 1024px) 80vw, 56vw" quality={90} className="object-cover object-[50%_25%]" />
            </div>
          </div>
        </motion.div>
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:gap-24">
          <div>
            <h3 className="text-xl font-semibold text-bone lg:text-2xl">{t("One topic, one sitting")}</h3>
            <p className="mt-2.5 text-base leading-[1.75] text-mist">{t("A workshop is right when a single thing is holding you up. You may need a price list, a daily sales report or a marketing plan for the next festival. You work on it in the room and go home with it finished. What happens after that is up to you.")}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-bone lg:text-2xl">{t("The whole business, six months")}</h3>
            <p className="mt-2.5 text-base leading-[1.75] text-mist">{t("Mentorship is right when the trouble is in how the business runs every day, and you know you will stop halfway if nobody checks. It is slower and asks more of you. If a problem is still there three months after a workshop or a course, this is probably the better choice.")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const shelves = [
  ["Above ₹2 crore", "Team structure, managers who decide on their own, and planning the next big step. Mentorship suits this size."],
  ["₹1 crore to ₹2 crore", "You need written systems and a second person people can go to. Mentorship helps most here, because habits have to change along with the paperwork."],
  ["₹10 lakh to ₹1 crore", "More customers, your first staff and better control of cash. Begin with Sales & Marketing or the bundle. Think of mentorship if you stay stuck."],
  ["First year, under ₹10 lakh", "Learn the basics properly: who your customer is, what to charge, and where the cash goes. Business 1.0 and the free community are enough."],
  ["Still thinking about it", "Test the idea cheaply and talk to people who have already started. The community is free, and Business Canvas costs ₹499."],
];

/* 10. By business size: one tall photo of a rack cut into five shelves, the smallest business on the lowest shelf. */
export function PRShelves() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Programs by business size")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="By yearly turnover" title="What Usually Helps at Your Size" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Find your shelf. Read it from the bottom if you have not started yet.")}</p>} />
      <div className="gutter relative">
        <div className="absolute inset-y-0 left-[var(--gutter)] w-24 overflow-hidden rounded-2xl sm:w-48 lg:w-[34%]">
          <Image src="/images/msme/aisle.webp" alt="Tall storage racks on both sides of an aisle" fill sizes="(max-width: 1024px) 60vw, 45vw" quality={90} className="object-cover object-[50%_55%]" />
        </div>
      <ol className="relative">
        {shelves.map(([size, text]) => (
          <motion.li key={size} {...rise(0, 20)} className="border-b-[6px] border-ink pl-[7.5rem] last:border-b-0 sm:pl-[14rem] lg:pl-[39%]">
            <div className="flex min-h-36 flex-col justify-center border-b border-veil/15 py-5">
              <h3 className="font-display text-[clamp(1.8rem,2.5vw,2.5rem)] leading-none tracking-wide text-bone">{t(size)}</h3>
              <p className="mt-2 max-w-2xl text-base leading-[1.7] text-mist">{t(text)}</p>
            </div>
          </motion.li>
        ))}
      </ol>
      </div>
    </section>
  );
}

const outside = [
  ["A loan or an investor", "We do not give finance or arrange it."],
  ["Someone to do the work for you", "You will still make the calls, talk to the staff and take the decisions."],
  ["Tax and legal advice", "Your CA or lawyer has to do that. We can help you prepare better questions for them."],
  ["A promised turnover", "Anybody who gives you a number in advance is guessing."],
];

/* 11. What is not included and what it costs: his portrait stands between a list and a plain sum. */
export function PRLimits() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What the programs do not include")} className="pt-16 lg:pt-24">
      <div className="relative overflow-hidden bg-ink-2">
        <div className="gutter grid gap-9 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)] lg:items-center lg:gap-12 lg:py-0">
          <motion.div {...rise()} className="lg:py-16">
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.6rem)] leading-[0.9] tracking-wide text-bone">{t("What You Will Not Get From Any of Them")}</h2>
            <dl className="mt-6 space-y-4">
              {outside.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-lg font-semibold text-bone">{t(k)}</dt>
                  <dd className="text-base leading-[1.65] text-mist">{t(v)}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
          <motion.div {...rise(0.08, 40)} className="relative h-96 overflow-hidden rounded-2xl lg:h-full lg:min-h-[40rem] lg:rounded-none">
            <Image src="/images/course-linkedin.webp" alt="Sagar Babar in his office" fill sizes="(max-width: 1024px) 96vw, 60vw" quality={90} className="object-cover object-[45%_20%]" />
          </motion.div>
          <motion.div {...rise(0.14)} className="lg:py-16">
            <h3 className="font-serif text-[clamp(1.7rem,2.3vw,2.2rem)] italic leading-tight text-crimson-2">{t("Is the fee worth it?")}</h3>
            <p className="mt-4 text-base leading-[1.75] text-mist">{t("Think of one mistake from last year. Perhaps you bought a month of stock on a guess, lost a good customer because nobody called back, or hired the wrong person in a hurry.")}</p>
            <p className="mt-4 text-base leading-[1.75] text-mist">{t("Write down what it cost you in rupees and keep it next to the fee. If the fee is higher, wait. The free community and a ₹499 course will still be there while you decide.")}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
