"use client";

import { useLanguage } from "@/app/i18n";
import { photoAlt } from "@/lib/photo-alt";
import Image from "next/image";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/home/sections/sectionFx";
import { useRise } from "@/components/mentorship/MT";

const earns = [
  { who: "Rishikesh Mane", what: "A consultancy", photo: "/images/avatar-rishikesh.webp", text: "It sells time and knowledge, so the owner’s own hours are the limit. Once the week is full, there are only two ways to earn more. He can charge better, or he can teach somebody else to do part of the work." },
  { who: "Rohan Deshmukh", what: "An agency", photo: null, text: "It sells projects to other businesses. A few large clients can fill the whole month, and then one of them pays late or leaves. An agency needs new enquiries coming in even when the team is busy." },
  { who: "Datta Dhige", what: "A vegetable business", photo: "/images/avatar-datta.webp", text: "The season decides what is ready and the market decides the rate. Vegetables also have to reach the buyer before they spoil. Regular buyers and an honest count of wastage matter more here than advertising." },
  { who: "Vanita Kanade", what: "A home food business", photo: "/images/avatar-vanita.webp", text: "The first customers are neighbours and friends. The hard part is selling to people who do not know you, and keeping the price right when oil, vegetables and gas become costlier." },
];

/* 7. How each business earns: real learner portraits in a row of arches, the explanation standing under each one. */
export function STEarn() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("How each of the four businesses earns")} className="pt-16 lg:pt-24">
      <SectionHeading kicker="Before you compare" title="How Each Business Earns Its Money" aside={<p className="max-w-md text-base leading-relaxed text-mist">{t("Four people took the same kind of course and run four very different businesses. Start with the one that works most like yours.")}</p>} />
      <ul className="gutter grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        {earns.map((e, k) => (
          <motion.li key={e.who} {...rise(k * 0.07, 30)}>
            <div className="relative h-72 overflow-hidden rounded-t-full rounded-b-2xl bg-ink-3 ring-1 ring-white/10 lg:h-80">
              {e.photo ? (
                <Image src={e.photo} alt={photoAlt(e.photo) || e.who} fill sizes="(max-width: 640px) 100vw, 30vw" quality={90} className="object-cover object-top" />
              ) : (
                <Image src="/images/msme/reports.webp" alt="Printed charts with a phone on top" fill sizes="(max-width: 640px) 100vw, 30vw" quality={90} className="object-cover" />
              )}
            </div>
            <h3 className="mt-5 font-display text-[clamp(1.9rem,2.3vw,2.4rem)] leading-none tracking-wide text-bone">{t(e.what)}</h3>
            <p className="mt-1.5 text-sm font-semibold text-crimson-2">{t(e.who)}</p>
            <p className="mt-3 text-base leading-[1.7] text-mist">{t(e.text)}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

const parts = [
  ["The owner and the business", "Who they are, what they sell, where, and since when."],
  ["Where they started", "The number of customers, the size of the team, and the worry that kept them awake, in their own words."],
  ["The exact problem", "“I wanted growth” does not help you. “Most clients came through one person, and he retired” does."],
  ["What they learned", "The lesson, the template or the session they used."],
  ["What they did", "Each change in order, with rough dates. We also ask what they stopped doing."],
  ["What happened", "The result they are willing to share, and how long it took. If it came slowly, we say so."],
  ["What they would do differently", "This is often the most useful part for the next owner."],
];

/* 8. What a full story contains: a magazine contents page, with the interview photo as its cover. */
export function STContents() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("What a full case study contains")} className="pt-16 lg:pt-24">
      <motion.div {...rise(0, 40)} className="gutter">
        <div className="overflow-hidden rounded-2xl bg-paper text-[#0b0a0d] ring-1 ring-black/10 lg:grid lg:grid-cols-2">
          <div className="relative h-72 sm:h-96 lg:h-auto">
            <Image src="/images/gallery/people-11.webp" alt="Sagar Babar listening to Kamlesh Patel across a desk" fill sizes="(max-width: 1024px) 96vw, 75vw" quality={90} className="object-cover object-[50%_40%]" />
          </div>
          <div className="p-6 sm:p-10 lg:p-12">
            <h2 className="font-display text-[clamp(2.4rem,4.4vw,4.6rem)] leading-[0.9] tracking-wide">{t("What You Will Find in a Full Story")}</h2>
            <p className="mt-4 text-base leading-[1.7] text-black/75">{t("The full case studies are still being prepared with the owners. Every one will follow the same seven parts, so that you can put two of them side by side and compare.")}</p>
            <dl className="mt-6">
              {parts.map(([k, v]) => (
                <div key={k} className="border-t border-black/15 py-3">
                  <dt className="text-lg font-bold leading-snug">{t(k)}</dt>
                  <dd className="text-base leading-[1.6] text-black/75">{t(v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const asks = [
  { head: "About the start", qs: ["What did the business look like one month before the course?", "What had you already tried, and why did it not work?", "Which worry came back to you every night?"] },
  { head: "About the change", qs: ["What was the first thing you changed, and when?", "What did you stop doing?", "What was harder in your shop than it looked in the video?"] },
  { head: "About the result", qs: ["What is different now, and which record shows it?", "How long did you wait before you saw any change?", "What did it cost you in money, customers and family time?"] },
];

/* 9. The interview: a wide photo of two people talking on stage, and the questions rising over its lower edge in three columns. */
export function STInterview() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("Questions we ask every owner")} className="pt-16 lg:pt-24">
      <div className="relative">
        <div className="relative h-80 overflow-hidden sm:h-[28rem] lg:h-[38rem]">
          <Image src="/images/course-s1.webp" alt="Sagar Babar interviewing a guest on stage" fill sizes="(max-width: 1024px) 130vw, 100vw" quality={90} className="object-cover object-[50%_30%]" />
          <div aria-hidden className="absolute -inset-px bg-gradient-to-t from-ink from-2% via-transparent to-transparent" />
        </div>
        <div className="gutter relative -mt-14 lg:-mt-48">
          <motion.h2 {...rise()} className="max-w-[16ch] font-display text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.9] tracking-wide text-bone">{t("What We Ask Every Owner")}</motion.h2>
          <div className="mt-7 grid gap-8 lg:grid-cols-3 lg:gap-12">
            {asks.map((a, k) => (
              <motion.div key={a.head} {...rise(k * 0.07)}>
                <h3 className="border-b-2 border-crimson-2 pb-2.5 text-lg font-semibold text-bone">{t(a.head)}</h3>
                <ul className="mt-4 space-y-3.5">
                  {a.qs.map((q) => (
                    <li key={q} className="font-serif text-xl italic leading-snug text-bone/90">{t(q)}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <motion.p {...rise()} className="mt-9 max-w-4xl text-base leading-[1.75] text-mist lg:text-lg">{t("The conversation takes 30 to 45 minutes, and it can be in Marathi. We finish with one more question. If a friend in the same business asked whether to take this course, what would you say, including the things you did not like? The owner then reads the full draft and can remove any number or detail before it is published.")}</motion.p>
        </div>
      </div>
    </section>
  );
}

/* 10. One worked reading: a workshop photo hangs from the top right, and a printing-shop example runs down and under it. */
export function STExample() {
  const { t } = useLanguage();
  const { rise } = useRise();
  return (
    <section aria-label={t("An example of using someone else’s story")} className="pt-16 lg:pt-24">
      <div className="gutter lg:flow-root">
        <motion.div {...rise(0, 40)} className="relative mb-7 h-64 overflow-hidden rounded-2xl ring-1 ring-white/10 sm:h-80 lg:float-right lg:mb-8 lg:ml-14 lg:h-[27rem] lg:w-[46%]">
          <Image src="/images/msme/press.webp" alt="An old green press in a workshop" fill sizes="(max-width: 1024px) 96vw, 55vw" quality={90} className="object-cover" />
        </motion.div>
        <motion.h2 {...rise()} className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[0.92] tracking-wide text-bone">{t("Using a Story From Another Trade")}</motion.h2>
        <motion.div {...rise(0.08)} className="mt-5 space-y-4 text-base leading-[1.8] text-mist lg:text-lg">
          <p>{t("Suppose you run a small printing shop, and you read about an agency that used to depend on one big client. Your machines, your prices and your customers have nothing in common with theirs. The lesson still fits you: no single customer should be able to close your business by leaving.")}</p>
          <p>{t("So you take out your bill book and write down your five biggest customers of the last three months. Next to each name you write the total. If one of them is more than a third of your sales, you know what to work on this month. You can call two old customers who have stopped coming, and visit one new school or office that prints regularly.")}</p>
          <p>{t("That is enough from one story. Copying every step of another business rarely works, because their town, their season and their savings are different from yours. Pick one idea, try it for a month, and write down what happened. Then come back and read the next one.")}</p>
        </motion.div>
      </div>
    </section>
  );
}
